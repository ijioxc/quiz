% 單元 2 時域響應：畫出講義的圖 1~3、5，存到「圖」資料夾
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);
T2 = @(z, wn) tf(wn^2, [1 2*z*wn wn^2]);       % 二階標準式

% 圖 1：wn = 5，改變阻尼比 zeta
t = (0:0.002:4)';
figure('Theme', 'light', 'Position', [100 100 760 400]); hold on;
for z = [0.2 0.5 0.7 1 2]
    plot(t, step(T2(z, 5), t), 'DisplayName', sprintf('\\zeta = %.1f', z));
end
grid on; box on; xlabel('t (s)'); ylabel('y(t)  '); legend('Location', 'southeast');
title('\omega_n = 5，改變 \zeta');
exportgraphics(gcf, fullfile(outdir, 'fig1_zeta.png'), 'Resolution', 200);

% 圖 2：例題 25/(s^2+6s+25)，手算與 stepinfo 比較
G = tf(25, [1 6 25]);
wn = 5; z = 0.6; wd = wn*sqrt(1-z^2);
Mp = exp(-pi*z/sqrt(1-z^2))*100;  Tp = pi/wd;  Ts = 4/(z*wn);
S = stepinfo(G);
fprintf('例題  手算:   Mp = %.2f%%, Tp = %.3f s, Ts = %.3f s\n', Mp, Tp, Ts);
fprintf('例題  MATLAB: Mp = %.2f%%, Tp = %.3f s, Ts = %.3f s\n', ...
        S.Overshoot, S.PeakTime, S.SettlingTime);
t = (0:0.002:2.5)';  y = step(G, t);
figure('Theme', 'light', 'Position', [100 100 760 400]);
plot(t, y); hold on; plot(Tp, 1+Mp/100, 'ro', 'MarkerFaceColor', 'r');
yline([0.98 1.02], 'k--'); xline(S.SettlingTime, 'k:', 'LineWidth', 1.5);
text(Tp-0.05, 1+Mp/100+0.04, sprintf('最高點 %.3f，T_p = %.3f s', 1+Mp/100, Tp), ...
     'HorizontalAlignment', 'right', 'FontName', 'Microsoft JhengHei UI');
text(S.SettlingTime+0.03, 0.5, sprintf('T_s = %.2f s（進入 ±2%% 範圍）', S.SettlingTime), ...
     'FontName', 'Microsoft JhengHei UI');
grid on; ylim([0 1.2]); xlabel('t (s)'); ylabel('y(t)  ');
title('25/(s^2+6s+25) 的步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig2_specs.png'), 'Resolution', 200);

% 圖 3：zeta = 0.5，改變自然頻率 wn
t = (0:0.002:5)';
figure('Theme', 'light', 'Position', [100 100 760 400]); hold on;
for w = [2 5 10]
    S = stepinfo(T2(0.5, w));
    fprintf('wn = %2d: Mp = %.1f%%, Tp = %.3f s, Ts = %.3f s\n', w, ...
        S.Overshoot, S.PeakTime, S.SettlingTime);
    plot(t, step(T2(0.5, w), t), 'DisplayName', sprintf('\\omega_n = %d', w));
end
grid on; box on; xlabel('t (s)'); ylabel('y(t)  '); legend('Location', 'southeast');
title('\zeta = 0.5，改變 \omega_n');
exportgraphics(gcf, fullfile(outdir, 'fig3_wn.png'), 'Resolution', 200);

% 圖 5：設計題 K/(s(s+4)) 加單位負回授
t = (0:0.002:4)';
figure('Theme', 'light', 'Position', [100 100 760 400]); hold on;
for K = [4 16 64]
    T = feedback(tf(K, [1 4 0]), 1);
    S = stepinfo(T);
    fprintf('K = %2d: zeta = %.2f, Mp = %.1f%%, Ts = %.3f s\n', ...
        K, 2/sqrt(K), S.Overshoot, S.SettlingTime);
    plot(t, step(T, t), 'DisplayName', sprintf('K = %d', K));
end
grid on; box on; xlabel('t (s)'); ylabel('y(t)  '); legend('Location', 'southeast');
title('不同 K 的閉迴路步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig5_design.png'), 'Resolution', 200);
