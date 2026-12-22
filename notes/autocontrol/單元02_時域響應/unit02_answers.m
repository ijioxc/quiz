% 單元 2 練習的驗算（先自己算完再看）
clear;

% 練習 1：100/(s^2+10s+100)
S = stepinfo(tf(100, [1 10 100]));
fprintf('練習 1: Mp = %.1f%%, Tp = %.3f s, Ts = %.3f s\n', S.Overshoot, S.PeakTime, S.SettlingTime);

% 練習 2：K/(s(s+6)) 加單位負回授，Mp = 5%
z = -log(0.05)/sqrt(pi^2 + log(0.05)^2);
K = (3/z)^2;
S = stepinfo(feedback(tf(K, [1 6 0]), 1));
fprintf('練習 2: zeta = %.3f, K = %.1f, Mp = %.2f%%, Ts = %.3f s\n', z, K, S.Overshoot, S.SettlingTime);
