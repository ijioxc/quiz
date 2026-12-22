% 單元 3 穩定度與 Routh：畫出講義的圖 1、2、4，存到「圖」資料夾
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);

% 圖 1：極點在左半面、虛軸、右半面
S = {tf(5, [1 1 5]), tf(5, [1 0 5]), tf(5, [1 -0.4 5])};
names = {'左半面：穩定', '虛軸上：臨界穩定', '右半面：不穩定'};
t = (0:0.01:10)';  col = lines(3);
figure('Theme', 'light', 'Position', [100 100 1000 400]);
tiledlayout(1, 2, 'TileSpacing', 'compact');
nexttile; hold on;
for n = 1:3
    p = pole(S{n});
    plot(real(p), imag(p), 'x', 'Color', col(n,:), 'MarkerSize', 13, 'LineWidth', 2.5);
end
xline(0, 'k'); yline(0, 'k'); grid on; box on; axis([-1 1 -3 3]);
xlabel('實部'); ylabel('虛部  '); title('極點位置');
nexttile; hold on;
for n = 1:3, plot(t, step(S{n}, t), 'Color', col(n,:)); end
grid on; box on; xlabel('t (s)'); ylabel('y(t)  ');
legend(names, 'Location', 'northwest'); title('步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig1_stability.png'), 'Resolution', 200);

% 圖 2：例題 s^3+2s^2+3s+10
p = [1 2 3 10];
[R, n] = routh_table(p);
disp('例題的 Routh 表：'); disp(R);
fprintf('變號 %d 次，右半面極點 %d 個\n', n, sum(real(roots(p)) > 0));
disp('極點：'); disp(roots(p));
figure('Theme', 'light', 'Position', [100 100 760 400]);
plot(t, step(tf(10, p), t)); grid on; xlabel('t (s)'); ylabel('y(t)  ');
title('10/(s^3+2s^2+3s+10) 的步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig2_example.png'), 'Resolution', 200);

% 圖 4：K/(s(s+2)(s+4)) 加單位負回授，找 K 的範圍
G = zpk([], [0 -2 -4], 1);
[Gm, ~, w] = margin(G);
fprintf('臨界 K = %.3f，振盪頻率 = %.3f rad/s（margin 核對）\n', Gm, w);
figure('Theme', 'light', 'Position', [100 100 760 400]); hold on;
for K = [20 48 60]
    r = roots([1 6 8 K]);  [~, i] = max(real(r));
    fprintf('K = %d：最靠右的極點 %.3f ± %.3fj\n', K, real(r(i)), abs(imag(r(i))));
    plot(t, step(feedback(K*G, 1), t), 'DisplayName', sprintf('K = %d', K));
end
grid on; box on; xlabel('t (s)'); ylabel('y(t)  '); legend('Location', 'northwest');
title('不同 K 的閉迴路步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig4_K.png'), 'Resolution', 200);
