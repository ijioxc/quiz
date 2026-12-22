%% 單元 1 轉移函數與方塊圖
% 直接按 Run。會畫出講義的圖 1、2、4，並存到「圖」資料夾。
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);

%% 1. 微分方程式 -> 轉移函數
% y'' + 3y' + 2y = 2u   =>   G(s) = 2/(s^2 + 3s + 2)
G = tf(2, [1 3 2])
disp('G 的極點：');      disp(pole(G))
disp('G 的直流增益：');  disp(dcgain(G))

%% 2. 圖 2：手算的步階響應和 MATLAB 比較
t  = (0:0.01:8)';
y1 = step(G, t);                       % MATLAB
y2 = 1 - 2*exp(-t) + exp(-2*t);        % 手算
fprintf('手算與 MATLAB 最大差 = %.2e\n', max(abs(y1 - y2)));

figure('Theme', 'light', 'Position', [100 100 760 400]);
plot(t, y1, t(1:40:end), y2(1:40:end), 'o');
grid on; xlabel('t (s)'); ylabel('y(t)  '); ylim([0 1.1]);
legend('MATLAB step(G)', '手算公式', 'Location', 'southeast');
title('G(s) 的步階響應：手算與 MATLAB 重合');
exportgraphics(gcf, fullfile(outdir, 'fig2_step.png'), 'Resolution', 200);

%% 3. 圖 1：極點位置決定響應的樣子（三個系統的直流增益都是 1）
S = {tf(1, [1 1]), tf(10, [1 2 10]), tf(3, [1 3])};
names = {'極點 -1', '極點 -1 \pm 3j', '極點 -3'};
col = lines(3);
figure('Theme', 'light', 'Position', [100 100 1000 400]);
tiledlayout(1, 2, 'TileSpacing', 'compact');
nexttile; hold on;
for n = 1:3
    p = pole(S{n});
    plot(real(p), imag(p), 'x', 'Color', col(n,:), 'MarkerSize', 13, 'LineWidth', 2.5);
end
xline(0, 'k'); yline(0, 'k'); grid on; box on; axis([-4 1 -4 4]);
xlabel('實部'); ylabel('虛部  '); title('極點位置（s 平面）');
nexttile; hold on;
for n = 1:3
    plot(t, step(S{n}, t), 'Color', col(n,:));
end
grid on; box on; xlim([0 6]); xlabel('t (s)'); ylabel('y(t)  ');
legend(names, 'Location', 'southeast'); title('對應的步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig1_poles.png'), 'Resolution', 200);

%% 4. 圖 4：加上單位負回授，改變增益 K
figure('Theme', 'light', 'Position', [100 100 760 400]); hold on;
for K = [1 4 20]
    T = feedback(K*G, 1);              % T = KG/(1+KG)
    p = pole(T);
    fprintf('K = %2d：直流增益 %.3f，極點 %s, %s\n', K, dcgain(T), num2str(p(1)), num2str(p(2)));
    plot(t, step(T, t), 'DisplayName', sprintf('K = %d', K));
end
yline(1, 'k--', '目標 r = 1', 'HandleVisibility', 'off');
grid on; box on; xlim([0 6]); xlabel('t (s)'); ylabel('y(t)  ');
legend('Location', 'southeast');
title('K 越大越接近目標，但晃得越厲害');
exportgraphics(gcf, fullfile(outdir, 'fig4_feedback.png'), 'Resolution', 200);

%% 5. 三個化簡規則的指令
A = tf(1, [1 1]);  B = tf(2, [1 4]);
series_AB   = series(A, B)             % 串聯 = A*B
parallel_AB = parallel(A, B)           % 並聯 = A+B
feedback_AB = feedback(A, B)           % 負回授 = A/(1+A*B)

%% 6. 回頭看作業 1 的懸吊：它就是一個負回授系統
m = 100; b = 300; k = 3e4;
L  = tf([b k], [m 0 0]);               % (bs+k)/(ms^2)
T1 = feedback(L, 1);                   % L/(1+L)
T2 = tf([b k], [m b k]);               % 作業 1 的答案
fprintf('懸吊：兩種寫法的步階響應最大差 = %.2e\n', max(abs(step(T1, t) - step(T2, t))));
