% 單元 4 練習的驗算（先自己算完再看）
clear;
s = tf('s');

% 練習 1：40/((s+2)(s+5))
T = feedback(40/((s+2)*(s+5)), 1);
t = (0:0.01:20)';  y = lsim(T, t, t);
fprintf('練習 1：穩定 = %d，步階誤差 = %.4f\n', isstable(T), 1-dcgain(T));
fprintf('練習 1：斜坡誤差 t = 10 s 是 %.3f，t = 20 s 是 %.3f（一直變大）\n', 10-y(1001), 20-y(end));

% 練習 2：K/(s(s+1)(s+5))，斜坡誤差要 <= 0.25
for K = [19 20 25 29 31]
    T = feedback(K/(s*(s+1)*(s+5)), 1);
    if isstable(T)
        t = (0:0.02:600)';  y = lsim(T, t, t);
        fprintf('練習 2：K = %d 穩定，公式 5/K = %.4f，模擬 = %.4f\n', K, 5/K, t(end)-y(end));
    else
        fprintf('練習 2：K = %d 不穩定\n', K);
    end
end
