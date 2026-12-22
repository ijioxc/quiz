% 單元 4 穩態誤差：畫出講義的圖 1、2、4，存到「圖」資料夾
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);
s = tf('s');

% 例題：型別 0 和型別 1（單位負回授）
G0 = 20/((s+1)*(s+4));
G1 = 20/(s*(s+4));
T0 = feedback(G0, 1);  T1 = feedback(G1, 1);
fprintf('閉迴路穩定嗎？型別 0：%d，型別 1：%d（1 = 穩定）\n', isstable(T0), isstable(T1));
t = (0:0.01:5)';
fprintf('步階誤差：型別 0 = %.4f，型別 1 = %.4f\n', 1-dcgain(T0), 1-dcgain(T1));

% 圖 1：步階輸入
figure('Theme', 'light', 'Position', [100 100 760 400]);
plot(t, step(T0, t), t, step(T1, t)); hold on; yline(1, 'k--');
grid on; xlabel('t (s)'); ylabel('y(t)  ');
legend('型別 0', '型別 1', '輸入 r = 1', 'Location', 'southeast'); title('步階輸入');
exportgraphics(gcf, fullfile(outdir, 'fig1_step.png'), 'Resolution', 200);

% 圖 2：斜坡輸入
y0 = lsim(T0, t, t);  y1 = lsim(T1, t, t);
fprintf('斜坡誤差 (t = 5 s)：型別 0 = %.4f（還在變大），型別 1 = %.4f\n', 5-y0(end), 5-y1(end));
figure('Theme', 'light', 'Position', [100 100 760 400]);
plot(t, y0, t, y1, t, t, 'k--');
grid on; xlabel('t (s)'); ylabel('y(t)  ');
legend('型別 0', '型別 1', '輸入 r = t', 'Location', 'southeast'); title('斜坡輸入');
exportgraphics(gcf, fullfile(outdir, 'fig2_ramp.png'), 'Resolution', 200);

% 圖 4：K/(s(s+2)(s+4))，K 對斜坡誤差的影響
t = (0:0.01:20)';
figure('Theme', 'light', 'Position', [100 100 760 400]); hold on;
for K = [8 16 32 60]
    T = feedback(K/(s*(s+2)*(s+4)), 1);
    if isstable(T)
        t2 = (0:0.01:60)';  y = lsim(T, t2, t2);
        fprintf('K = %2d：穩定，公式 8/K = %.4f，模擬 = %.4f\n', K, 8/K, t2(end)-y(end));
        plot(t, t - lsim(T, t, t), 'DisplayName', sprintf('K = %d', K));
    else
        fprintf('K = %2d：不穩定，誤差會發散，公式不能用\n', K);
    end
end
grid on; box on; xlabel('t (s)'); ylabel('誤差 e(t)  '); legend('Location', 'northeast');
title('斜坡輸入的誤差 e(t) = r(t) - y(t)');
exportgraphics(gcf, fullfile(outdir, 'fig4_K.png'), 'Resolution', 200);
