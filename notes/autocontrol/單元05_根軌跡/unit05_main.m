% 單元 5 根軌跡：畫出講義的圖 1~4，存到「圖」資料夾
% 想直接看 MATLAB 內建的互動圖，可輸入 rlocus(G)
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);
fs = {'FontName', 'Microsoft JhengHei UI', 'FontSize', 10};
s = tf('s');
G  = 1/(s*(s+2)*(s+4));
kk = [linspace(0, 10, 2001) linspace(10.1, 400, 2000)];      % K 的範圍

% 圖 1：例題的根軌跡與手算點
sb = max(roots([3 12 8]));  Kb = -(sb^3 + 6*sb^2 + 8*sb);    % 分離點
[Kc, ~, wc] = margin(G);                                     % 與虛軸交點
fprintf('分離點 s = %.3f，K = %.3f\n', sb, Kb);
fprintf('與虛軸交點 K = %.3f，s = ±%.3fj\n', Kc, wc);
fprintf('核對：K = %.3f 時極點 = %s\n', Kb, mat2str(sort(real(roots([1 6 8 Kb])))', 4));
r = rlocus(G, kk);
figure('Theme', 'light', 'Position', [100 100 760 480]); hold on;
h1 = plot(real(r)', imag(r)', 'Color', [0 0.45 0.74]);
a = [0 6];
h2 = plot(-2 + a*cosd(60), a*sind(60), 'k--', -2 + a*cosd(60), -a*sind(60), 'k--', 'LineWidth', 1);
h3 = plot([0 -2 -4], [0 0 0], 'kx', 'MarkerSize', 12, 'LineWidth', 2.5);
h4 = plot([sb 0 0], [0 wc -wc], 'ro', 'MarkerFaceColor', 'r');
text(sb-0.1, -0.45, sprintf('分離點 %.3f', sb), 'HorizontalAlignment', 'right', ...
     'BackgroundColor', 'w', 'Margin', 1, fs{:});
text(0.15, wc-0.25, sprintf('K = %.0f，%.3fj', Kc, wc), fs{:});
xline(0, 'k', 'LineWidth', 0.8); grid on; box on; axis([-7 2 -4.5 4.5]);
xlabel('實部'); ylabel('虛部  '); title('K/(s(s+2)(s+4)) 的根軌跡');
legend([h1(1) h2(1) h3 h4], '根軌跡', '漸近線', '開迴路極點（K = 0）', '手算點', 'Location', 'northwest');
exportgraphics(gcf, fullfile(outdir, 'fig1_locus.png'), 'Resolution', 200);

% 圖 2：用 zeta = 0.5 的直線選 K
a0 = 2/3;  K = 4*a0^2*(6-2*a0);  p = roots([1 6 8 K]);
fprintf('zeta = 0.5：K = %.3f，極點 = %.3f, %.3f ± %.3fj\n', K, min(real(p)), max(real(p)), max(imag(p)));
fprintf('核對：主極點的 zeta = %.3f\n', -max(real(p))/abs(p(imag(p) > 0)));
figure('Theme', 'light', 'Position', [100 100 760 440]); hold on;
h1 = plot(real(r)', imag(r)', 'Color', [0 0.45 0.74]);
h2 = plot([0 -2], [0 2*tand(60)], 'm--', [0 -2], [0 -2*tand(60)], 'm--', 'LineWidth', 1.2);
h3 = plot(real(p), imag(p), 'rs', 'MarkerFaceColor', 'r', 'MarkerSize', 8);
text(max(real(p))-0.15, max(imag(p))+0.05, sprintf('%.3f + %.3fj', max(real(p)), max(imag(p))), ...
     'HorizontalAlignment', 'right', fs{:});
xline(0, 'k', 'LineWidth', 0.8); grid on; box on; axis([-6 1 -3 3]);
xlabel('實部'); ylabel('虛部  '); title('\zeta = 0.5 的直線與根軌跡的交點');
legend([h1(1) h2(1) h3], '根軌跡', '\zeta = 0.5', sprintf('K = %.2f 的三個極點', K), 'Location', 'northwest');
exportgraphics(gcf, fullfile(outdir, 'fig2_zeta.png'), 'Resolution', 200);

% 圖 3：選好的 K 的步階響應
T = feedback(K*G, 1);  S = stepinfo(T);
fprintf('步階響應：Mp = %.1f%%，Ts = %.2f s\n', S.Overshoot, S.SettlingTime);
t = (0:0.01:12)';
figure('Theme', 'light', 'Position', [100 100 760 400]);
plot(t, step(T, t)); hold on; yline(1, 'k--');
grid on; ylim([0 1.4]); xlabel('t (s)'); ylabel('y(t)  ');
title(sprintf('K = %.2f 的步階響應', K));
exportgraphics(gcf, fullfile(outdir, 'fig3_step.png'), 'Resolution', 200);

% 圖 4：加一個零點 s = -3
G2 = (s+3)*G;  r2 = rlocus(G2, kk);
fprintf('加零點後，K 到 400 為止極點最大實部 = %.3f（都 <= 0）\n', max(real(r2(:))));
figure('Theme', 'light', 'Position', [100 100 1000 400]);
tiledlayout(1, 2, 'TileSpacing', 'compact');
R = {r, r2};  name = {'原系統', '加零點 s = -3'};
for n = 1:2
    nexttile; hold on;
    plot(real(R{n})', imag(R{n})', 'Color', [0 0.45 0.74]);
    plot([0 -2 -4], [0 0 0], 'kx', 'MarkerSize', 12, 'LineWidth', 2.5);
    if n == 2, plot(-3, 0, 'ko', 'MarkerSize', 10, 'LineWidth', 2); end
    xline(0, 'k', 'LineWidth', 0.8); grid on; box on; axis([-7 2 -6 6]);
    xlabel('實部'); ylabel('虛部  '); title(name{n});
end
exportgraphics(gcf, fullfile(outdir, 'fig4_zero.png'), 'Resolution', 200);
