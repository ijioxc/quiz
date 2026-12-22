% 單元 8 用 Simulink 畫狀態回授的方塊圖，並和 ss 的結果比較
clear;
here = fileparts(mfilename('fullpath'));
mdl  = 'unit08_feedback';
file = fullfile(here, [mdl '.slx']);
if bdIsLoaded(mdl), close_system(mdl, 0); end
if exist(file, 'file')
    load_system(file); Simulink.BlockDiagram.deleteContents(mdl);
else
    new_system(mdl);
end
add_block('simulink/Sources/Step', [mdl '/r'], 'Time', '0', 'Position', [40 85 80 125]);
add_block('simulink/Math Operations/Gain', [mdl '/N'], 'Gain', '16', 'Position', [120 82 170 128]);
add_block('simulink/Math Operations/Sum', [mdl '/Sum'], 'Inputs', '|+-', 'Position', [220 92 246 118]);
add_block('simulink/Continuous/State-Space', [mdl '/x'' = Ax + Bu'], 'A', '[0 1; -2 -3]', 'B', '[0; 2]', ...
          'C', 'eye(2)', 'D', '[0; 0]', 'Position', [300 78 430 132]);
add_block('simulink/Math Operations/Gain', [mdl '/C'], 'Gain', '[1 0]', ...
          'Multiplication', 'Matrix(K*u)', 'Position', [520 82 580 128]);
add_block('simulink/Sinks/Scope', [mdl '/y'], 'Position', [640 88 675 122]);
add_block('simulink/Math Operations/Gain', [mdl '/K'], 'Gain', '[15 2.5]', 'Orientation', 'left', ...
          'Multiplication', 'Matrix(K*u)', 'Position', [325 180 405 230]);
plant = 'x'' = Ax + Bu/1';
add_line(mdl, 'r/1', 'N/1');    add_line(mdl, 'N/1', 'Sum/1');
add_line(mdl, 'Sum/1', plant);  add_line(mdl, plant, 'C/1');  add_line(mdl, 'C/1', 'y/1');
port = @(b, k) get_param([mdl '/' b], 'PortHandles').(k);
x = get_param(port('x'' = Ax + Bu', 'Outport'), 'Position');
ki = get_param(port('K', 'Inport'), 'Position');  ko = get_param(port('K', 'Outport'), 'Position');
in = port('Sum', 'Inport');  s = get_param(in(2), 'Position');
add_line(mdl, [475 x(2); 475 ki(2); ki]);          % x -> K
add_line(mdl, [ko; s(1) ko(2); s]);                % K -> Sum
set_param(port('C', 'Outport'), 'DataLogging', 'on');
set_param(mdl, 'StopTime', '4', 'MaxStep', '0.005');
save_system(mdl, file);
print(['-s' mdl], '-dpng', '-r200', fullfile(here, '圖', 'fig2_simulink.png'));

out = sim(mdl, 'ReturnWorkspaceOutputs', 'on');
y   = out.logsout.get(1).Values;
tt  = (0:0.001:4)';
A = [0 1; -2 -3];  B = [0; 2];
yT  = interp1(tt, step(ss(A - B*[15 2.5], B*16, [1 0], 0), tt), y.Time);
err = max(abs(squeeze(y.Data) - yT));
assert(err < 1e-3, 'Simulink 與 ss 不符，請檢查接線');
fprintf('Simulink 與 ss 最大差 = %.2e\n', err);
