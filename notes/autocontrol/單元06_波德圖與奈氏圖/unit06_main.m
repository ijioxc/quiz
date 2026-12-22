% 單元 6 波德圖與奈氏圖：畫出講義的圖 1~4，存到「圖」資料夾
% 想看 MATLAB 內建的圖，可輸入 margin(8*G) 或 nyquist(8*G)
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);
fs = {'FontName', 'Microsoft JhengHei UI', 'FontSize', 10};
s = tf('s');

% 圖 1：弦波輸入 1/(s+1)，w = 1
t = (0:0.01:20)';  y = lsim(1/(s+1), sin(t), t);
fprintf('1/(s+1)，w = 1：模擬振幅 = %.3f，手算 0.707\n', max(y(t > 12)));
figure('Theme', 'light', 'Position', [100 100 760 360]);
plot(t, sin(t), '--', t, y); grid on; ylim([-1.2 1.2]);
xlabel('t (s)'); ylabel('振幅  '); legend('輸入 sin(t)', '輸出 y(t)', 'Location', 'southeast');
title('1/(s+1) 的弦波響應');
exportgraphics(gcf, fullfile(outdir, 'fig1_sine.png'), 'Resolution', 200);

% 圖 2：K = 8 的波德圖、漸近線與裕度
G = 1/(s*(s+2)*(s+4));
[Gm, Pm, wg, wp] = margin(8*G);
fprintf('K = 8：GM = %.3f (%.2f dB)，w = %.3f；PM = %.2f 度，w = %.3f\n', Gm, 20*log10(Gm), wg, Pm, wp);
w = logspace(-1, 2, 600)';
[m, p] = bode(8*G, w);  m = 20*log10(squeeze(m));  p = squeeze(p);
as = -20*log10(w) - 20*max(log10(w/2), 0) - 20*max(log10(w/4), 0);
figure('Theme', 'light', 'Position', [100 100 760 560]);
tiledlayout(2, 1, 'TileSpacing', 'compact');
nexttile; semilogx(w, m, w, as, 'k--', 'LineWidth', 1.6); hold on; yline(0, 'k');
plot([wg wg], [0 -20*log10(Gm)], 'r', 'LineWidth', 2.5);
text(wg*1.1, -10*log10(Gm)+1, sprintf('GM = %.1f dB', 20*log10(Gm)), fs{:});
grid on; ylim([-100 40]); ylabel('大小 (dB)  '); legend('實際', '漸近線', 'Location', 'southwest');
title('8/(s(s+2)(s+4)) 的波德圖');
nexttile; semilogx(w, p, 'LineWidth', 1.6); hold on; yline(-180, 'k');
plot([wp wp], [-180 -180+Pm], 'r', 'LineWidth', 2.5);
text(wp*0.9, -160, sprintf('PM = %.1f°', Pm), 'HorizontalAlignment', 'right', fs{:});
grid on; ylim([-270 -80]); yticks(-270:45:-90); xlabel('\omega (rad/s)'); ylabel('相位 (度)  ');
exportgraphics(gcf, fullfile(outdir, 'fig2_bode.png'), 'Resolution', 200);

% 圖 4：不同 K 的奈氏圖
w = logspace(-0.7, 2, 2000)';  col = lines(3);  Ks = [8 48 96];
H = squeeze(freqresp(G, w));
figure('Theme', 'light', 'Position', [100 100 760 440]); hold on;
for n = 1:3
    h(n) = plot(Ks(n)*real(H), Ks(n)*imag(H), 'Color', col(n,:)); %#ok<SAGROW>
    plot(Ks(n)*real(H), -Ks(n)*imag(H), '--', 'Color', col(n,:), 'LineWidth', 1.2);
    r = roots([1 6 8 Ks(n)]);
    fprintf('K = %2d：與負實軸交點 = %.3f，右半面閉迴路極點 = %d 個\n', Ks(n), -Ks(n)/48, sum(real(r) > 1e-9));
end
plot(-1, 0, 'r+', 'MarkerSize', 14, 'LineWidth', 2.5); text(-1.05, 0.2, '-1', 'Color', 'r', fs{:});
xline(0, 'k', 'LineWidth', 0.8); yline(0, 'k', 'LineWidth', 0.8);
grid on; box on; axis([-3.5 0.5 -1.5 1.5]); xlabel('實部'); ylabel('虛部  ');
legend(h, 'K = 8', 'K = 48', 'K = 96', 'Location', 'southwest'); title('奈氏圖（虛線是負頻率）');
exportgraphics(gcf, fullfile(outdir, 'fig4_nyquist.png'), 'Resolution', 200);

% 圖 3：裕度和步階響應的關係
t = (0:0.01:12)';
figure('Theme', 'light', 'Position', [100 100 760 380]); hold on;
for K = [4 8 20]
    [Gm, Pm] = margin(K*G);  T = feedback(K*G, 1);  S = stepinfo(T);
    fprintf('K = %2d：GM = %.2f dB，PM = %.1f 度，Mp = %.1f%%\n', K, 20*log10(Gm), Pm, S.Overshoot);
    plot(t, step(T, t), 'DisplayName', sprintf('K = %d，PM = %.0f°', K, Pm));
end
grid on; box on; xlabel('t (s)'); ylabel('y(t)  '); legend('Location', 'southeast');
title('相位裕度越小，晃得越厲害');
exportgraphics(gcf, fullfile(outdir, 'fig3_step.png'), 'Resolution', 200);
