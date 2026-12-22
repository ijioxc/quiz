%% 單元 1 用 Simulink 畫方塊圖
% 自動建立兩個模型並匯出方塊圖：
%   unit01_loop.slx      講義例題（K = 4）
%   unit01_exercise.slx  練習 2 的題目
clear; close all;
here = fileparts(mfilename('fullpath'));
outdir = fullfile(here, '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end

%% 1. 例題：單位負回授
mdl = 'unit01_loop';
new_model_clean(mdl, here);
add_block('simulink/Sources/Step', [mdl '/r'], 'Time', '0', 'Position', [40 85 80 125]);
add_block('simulink/Math Operations/Sum', [mdl '/Sum'], 'Inputs', '|+-', 'Position', [140 92 166 118]);
add_block('simulink/Math Operations/Gain', [mdl '/K'], 'Gain', '4', 'Position', [220 82 270 128]);
add_block('simulink/Continuous/Transfer Fcn', [mdl '/G(s)'], 'Numerator', '[2]', ...
          'Denominator', '[1 3 2]', 'Position', [330 78 440 132]);
add_block('simulink/Sinks/Scope', [mdl '/y'], 'Position', [530 88 565 122]);
add_line(mdl, 'r/1', 'Sum/1');
add_line(mdl, 'Sum/1', 'K/1');
add_line(mdl, 'K/1', 'G(s)/1');
add_line(mdl, 'G(s)/1', 'y/1');
g = port_pos([mdl '/G(s)'], 'Outport', 1);  s1 = port_pos([mdl '/Sum'], 'Inport', 2);
add_line(mdl, [485 g(2); 485 190; s1(1) 190; s1]);      % 回授線：y -> Sum
ph = get_param([mdl '/G(s)'], 'PortHandles');
set_param(ph.Outport, 'DataLogging', 'on');          % 記錄輸出 y
set_param(mdl, 'StopTime', '6', 'MaxStep', '0.01');
save_system(mdl, fullfile(here, [mdl '.slx']));
print(['-s' mdl], '-dpng', '-r200', fullfile(outdir, 'fig3_simulink.png'));

%% 2. 執行模型，和 feedback() 的結果比較
out = sim(mdl, 'ReturnWorkspaceOutputs', 'on');
y   = out.logsout.get(1).Values;
T   = feedback(4*tf(2, [1 3 2]), 1);
yT  = interp1((0:0.001:6)', step(T, (0:0.001:6)'), y.Time);
fprintf('Simulink 與 feedback() 最大差 = %.2e\n', max(abs(squeeze(y.Data) - yT)));

%% 3. 練習 2 的方塊圖
ex = 'unit01_exercise';
new_model_clean(ex, here);
add_block('simulink/Sources/Step', [ex '/r'], 'Time', '0', 'Position', [40 85 80 125]);
add_block('simulink/Math Operations/Sum', [ex '/Sum1'], 'Inputs', '|+-', 'Position', [130 92 156 118]);
add_block('simulink/Math Operations/Gain', [ex '/K'], 'Gain', '10', 'Position', [205 82 255 128]);
add_block('simulink/Math Operations/Sum', [ex '/Sum2'], 'Inputs', '|+-', 'Position', [310 92 336 118]);
add_block('simulink/Continuous/Transfer Fcn', [ex '/G(s)'], 'Numerator', '[1]', ...
          'Denominator', '[1 0]', 'Position', [390 78 470 132]);
add_block('simulink/Math Operations/Gain', [ex '/H'], 'Gain', '3', 'Orientation', 'left', ...
          'Position', [405 170 455 210]);
add_block('simulink/Sinks/Scope', [ex '/y'], 'Position', [590 88 625 122]);
add_line(ex, 'r/1', 'Sum1/1');
add_line(ex, 'Sum1/1', 'K/1');
add_line(ex, 'K/1', 'Sum2/1');
add_line(ex, 'Sum2/1', 'G(s)/1');
add_line(ex, 'G(s)/1', 'y/1');
% 回授線用實際的埠座標來畫，才會真的接上
pos = @(blk, kind, n) port_pos([ex '/' blk], kind, n);
g = pos('G(s)', 'Outport', 1);  hi = pos('H', 'Inport', 1);  ho = pos('H', 'Outport', 1);
s1 = pos('Sum1', 'Inport', 2);  s2 = pos('Sum2', 'Inport', 2);
add_line(ex, [510 g(2); 510 hi(2); hi]);              % 內圈：y -> H
add_line(ex, [ho; s2(1) ho(2); s2]);                  % H -> Sum2
add_line(ex, [550 g(2); 550 250; s1(1) 250; s1]);     % 外圈：y -> Sum1
ph = get_param([ex '/G(s)'], 'PortHandles');
set_param(ph.Outport, 'DataLogging', 'on');
set_param(ex, 'StopTime', '1', 'MaxStep', '0.001');
save_system(ex, fullfile(here, [ex '.slx']));
print(['-s' ex], '-dpng', '-r200', fullfile(outdir, 'fig5_exercise.png'));
out = sim(ex, 'ReturnWorkspaceOutputs', 'on');
y   = out.logsout.get(1).Values;
err = max(abs(squeeze(y.Data) - 10/13*(1 - exp(-13*y.Time))));
assert(err < 1e-3, '練習 2 的模型和 10/(s+13) 不符，請檢查接線');
fprintf('練習 2 模型與 10/(s+13) 最大差 = %.2e\n', err);
disp('兩個 Simulink 模型都已建立並匯出');

if ~batchStartupOptionUsed, open_system(mdl); end     % 手動執行時打開模型來看

function new_model_clean(name, folder)
% 模型檔已存在就清空重畫，否則建新的
if bdIsLoaded(name), close_system(name, 0); end
file = fullfile(folder, [name '.slx']);
if exist(file, 'file')
    load_system(file);
    Simulink.BlockDiagram.deleteContents(name);
else
    new_system(name);
end
end

function p = port_pos(blk, kind, n)
% 取得方塊第 n 個輸入或輸出埠的座標
h = get_param(blk, 'PortHandles');
p = get_param(h.(kind)(n), 'Position');
end
