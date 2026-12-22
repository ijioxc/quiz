% 單元 6 練習的驗算（先自己算完再看）
clear;
s = tf('s');  G = 1/(s*(s+1)*(s+5));

% 練習 1：K = 10
[Gm, Pm, wg, wp] = margin(10*G);
fprintf('練習 1：GM = %.3f (%.2f dB)，w = %.3f；PM = %.2f 度，w = %.3f\n', Gm, 20*log10(Gm), wg, Pm, wp);

% 練習 2：K = 60
H = freqresp(60*G, sqrt(5));
fprintf('練習 2：與負實軸交點 = %.3f\n', real(H));
disp('  閉迴路極點：'); disp(roots([1 6 5 60]));
