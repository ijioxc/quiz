% 單元 4 用 Simulink 畫例題的方塊圖（斜坡輸入，K = 16），並和 feedback() 比較
clear;
here = fileparts(mfilename('fullpath'));
mdl  = 'unit04_ramp';
file = fullfile(here, [mdl '.slx']);
if bdIsLoaded(mdl), close_system(mdl, 0); end
if exist(file, 'file')
    load_system(file); Simulink.BlockDiagram.deleteContents(mdl);
else
    new_system(mdl);
end
add_block('simulink/Sources/Ramp', [mdl '/r'], 'Slope', '1', 'Position', [40 85 80 125]);
add_block('simulink/Math Operations/Sum', [mdl '/Sum'], 'Inputs', '|+-', 'Position', [140 92 166 118]);
add_block('simulink/Math Operations/Gain', [mdl '/K'], 'Gain', '16', 'Position', [220 82 270 128]);
add_block('simulink/Continuous/Transfer Fcn', [mdl '/G(s)'], 'Numerator', '[1]', ...
          'Denominator', '[1 6 8 0]', 'Position', [330 78 440 132]);
add_block('simulink/Sinks/Scope', [mdl '/y'], 'Position', [530 88 565 122]);
add_line(mdl, 'r/1', 'Sum/1');  add_line(mdl, 'Sum/1', 'K/1');
add_line(mdl, 'K/1', 'G(s)/1'); add_line(mdl, 'G(s)/1', 'y/1');
pg = get_param([mdl '/G(s)'], 'PortHandles');  g = get_param(pg.Outport, 'Position');
ps = get_param([mdl '/Sum'], 'PortHandles');   s = get_param(ps.Inport(2), 'Position');
add_line(mdl, [485 g(2); 485 190; s(1) 190; s]);         % 回授線
set_param(pg.Outport, 'DataLogging', 'on');
set_param(mdl, 'StopTime', '10', 'MaxStep', '0.005');
save_system(mdl, file);
print(['-s' mdl], '-dpng', '-r200', fullfile(here, '圖', 'fig3_simulink.png'));

out = sim(mdl, 'ReturnWorkspaceOutputs', 'on');
y   = out.logsout.get(1).Values;
tt  = (0:0.001:10)';
yT  = interp1(tt, lsim(feedback(tf(16, [1 6 8 0]), 1), tt, tt), y.Time);
err = max(abs(squeeze(y.Data) - yT));
assert(err < 1e-3, 'Simulink 與 feedback() 不符，請檢查接線');
fprintf('Simulink 與 feedback() 最大差 = %.2e\n', err);
