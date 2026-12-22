%% 單元 1 練習的驗算（先自己算完再看）
clear;

%% 練習 1：G = 10/(s+5)，回授 H = 2
T1 = feedback(tf(10, [1 5]), 2)
fprintf('練習 1：極點 %g，直流增益 %.3f\n', pole(T1), dcgain(T1));

%% 練習 2：先化簡內圈，再化簡外圈
inner = feedback(tf(1, [1 0]), 3)      % 內圈
T2    = feedback(10*inner, 1)          % 外圈
fprintf('練習 2：極點 %g，直流增益 %.3f\n', pole(T2), dcgain(T2));
