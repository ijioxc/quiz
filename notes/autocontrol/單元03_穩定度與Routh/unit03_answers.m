% 單元 3 練習的驗算（先自己算完再看）
clear;

% 練習 1：s^4+2s^3+3s^2+4s+5
p = [1 2 3 4 5];
[R, n] = routh_table(p);
disp('練習 1 的 Routh 表：'); disp(R);
fprintf('練習 1：變號 %d 次，右半面極點 %d 個\n', n, sum(real(roots(p)) > 0));
disp(roots(p));

% 練習 2：K/(s(s+1)(s+5)) 加單位負回授
[Gm, ~, w] = margin(zpk([], [0 -1 -5], 1));
fprintf('練習 2：臨界 K = %.3f，振盪頻率 = %.3f rad/s\n', Gm, w);
for K = [29 30 31]
    fprintf('K = %d：極點最大實部 = %.4f\n', K, max(real(roots([1 6 5 K]))));
end
