% 單元 8 狀態空間：畫出講義的圖 1、3，存到「圖」資料夾
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);

% 例題：y'' + 3y' + 2y = 2u，x1 = y，x2 = y'
A = [0 1; -2 -3];  B = [0; 2];  C = [1 0];  D = 0;
sys = ss(A, B, C, D);
disp('換回轉移函數：'); disp(tf(sys));
fprintf('A 的特徵值：%s\n', mat2str(sort(eig(A))', 4));
fprintf('可控性矩陣 = %s，rank = %d\n', mat2str(ctrb(A, B)), rank(ctrb(A, B)));
fprintf('可觀測性矩陣 = %s，rank = %d\n', mat2str(obsv(A, C)), rank(obsv(A, C)));

% 圖 1：兩個狀態的步階響應
t = (0:0.005:6)';  [y, ~, x] = step(sys, t);
figure('Theme', 'light', 'Position', [100 100 760 380]);
plot(t, x(:,1), t, x(:,2)); grid on; xlabel('t (s)'); ylabel('狀態  ');
legend('x_1 = y（位置）', 'x_2 = y''（速度）', 'Location', 'east'); title('兩個狀態的步階響應');
exportgraphics(gcf, fullfile(outdir, 'fig1_states.png'), 'Resolution', 200);

% 極點配置：希望極點在 -4 ± 4j
K = place(A, B, [-4+4j, -4-4j]);
Acl = A - B*K;
N = 1/(C*((-Acl)\B));                      % 讓 y 停在 r
fprintf('K = %s，N = %.3f\n', mat2str(K, 4), N);
fprintf('閉迴路極點：%s\n', mat2str(eig(Acl).', 4));
cl = ss(Acl, B*N, C, 0);  S0 = stepinfo(sys);  S1 = stepinfo(cl);
fprintf('原系統：Mp = %.1f%%, Ts = %.2f s\n', S0.Overshoot, S0.SettlingTime);
fprintf('配置後：Mp = %.1f%%, Ts = %.2f s\n', S1.Overshoot, S1.SettlingTime);

% 圖 3：輸出與控制力
[y1, ~, x1] = step(cl, t);  u1 = N - x1*K';
fprintf('控制力 u：最大 %.1f，最後 %.1f（原系統固定為 1）\n', max(u1), u1(end));
figure('Theme', 'light', 'Position', [100 100 1000 380]);
tiledlayout(1, 2, 'TileSpacing', 'compact');
nexttile; plot(t, y, t, y1); grid on; ylim([0 1.2]); xlabel('t (s)'); ylabel('y(t)  ');
legend('原系統', '極點配置後', 'Location', 'southeast'); title('輸出');
nexttile; plot(t, ones(size(t)), t, u1); grid on; xlabel('t (s)'); ylabel('u(t)  ');
legend('原系統', '極點配置後'); title('控制力');
exportgraphics(gcf, fullfile(outdir, 'fig3_place.png'), 'Resolution', 200);

% 不可控的例子
A2 = [-1 0; 0 -2];  B2 = [1; 0];
fprintf('不可控例子：可控性矩陣 = %s，rank = %d\n', mat2str(ctrb(A2, B2)), rank(ctrb(A2, B2)));
