% 單元 2 用 Simulink 畫設計題的方塊圖（K = 16），並和 feedback() 比較
clear;
here = fileparts(mfilename('fullpath'));
mdl  = 'unit02_design';
file = fullfile(here, [mdl '.slx']);
if bdIsLoaded(mdl), close_system(mdl, 0); end
if exist(file, 'file')
    load_system(file); Simulink.BlockDiagram.deleteContents(mdl);
else
    new_system(mdl);
end
add_block('simulink/Sources/Step', [mdl '/r'], 'Time', '0', 'Position', [40 85 80 125]);
add_block('simulink/Math Operations/Sum', [mdl '/Sum'], 'Inputs', '|+-', 'Position', [140 92 166 118]);
add_block('simulink/Math Operations/Gain', [mdl '/K'], 'Gain', '16', 'Position', [220 82 270 128]);
add_block('simulink/Continuous/Transfer Fcn', [mdl '/G(s)'], 'Numerator', '[1]', ...
          'Denominator', '[1 4 0]', 'Position', [330 78 440 132]);
add_block('simulink/Sinks/Scope', [mdl '/y'], 'Position', [530 88 565 122]);
add_line(mdl, 'r/1', 'Sum/1');  add_line(mdl, 'Sum/1', 'K/1');
add_line(mdl, 'K/1', 'G(s)/1'); add_line(mdl, 'G(s)/1', 'y/1');
pg = get_param([mdl '/G(s)'], 'PortHandles');  g = get_param(pg.Outport, 'Position');
ps = get_param([mdl '/Sum'], 'PortHandles');   s = get_param(ps.Inport(2), 'Position');
add_line(mdl, [485 g(2); 485 190; s(1) 190; s]);         % 回授線
set_param(pg.Outport, 'DataLogging', 'on');
set_param(mdl, 'StopTime', '4', 'MaxStep', '0.005');
save_system(mdl, file);
print(['-s' mdl], '-dpng', '-r200', fullfile(here, '圖', 'fig4_simulink.png'));

out = sim(mdl, 'ReturnWorkspaceOutputs', 'on');
y   = out.logsout.get(1).Values;
tt  = (0:0.001:4)';
yT  = interp1(tt, step(feedback(tf(16, [1 4 0]), 1), tt), y.Time);
err = max(abs(squeeze(y.Data) - yT));
assert(err < 1e-3, 'Simulink 與 feedback() 不符，請檢查接線');
fprintf('Simulink 與 feedback() 最大差 = %.2e\n', err);
