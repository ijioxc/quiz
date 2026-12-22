% 單元 7 PID 與補償器設計：畫出講義的圖 1、3、4，存到「圖」資料夾
clear; close all;
outdir = fullfile(fileparts(mfilename('fullpath')), '圖');
if ~exist(outdir, 'dir'), mkdir(outdir); end
set(groot, 'defaultAxesFontName', 'Microsoft JhengHei UI', 'defaultAxesFontSize', 11, ...
           'defaultLineLineWidth', 1.8);
s = tf('s');

% 圖 1：PD 控制 1/(s(s+4))
G = 1/(s*(s+4));
C = {pid(16), pid(64), pid(64, 0, 4)};
name = {'P：Kp = 16', 'P：Kp = 64', 'PD：Kp = 64, Kd = 4'};
t = (0:0.002:3)';
figure('Theme', 'light', 'Position', [100 100 760 380]); hold on;
for n = 1:3
    T = feedback(C{n}*G, 1);  S = stepinfo(T);
    fprintf('%-20s Mp = %.1f%%, Ts = %.2f s\n', name{n}, S.Overshoot, S.SettlingTime);
    plot(t, step(T, t));
end
disp('PD 的閉迴路極點：'); disp(pole(T));
grid on; box on; xlabel('t (s)'); ylabel('y(t)  '); legend(name, 'Location', 'southeast');
title('加上 D：又快又不太晃');
exportgraphics(gcf, fullfile(outdir, 'fig1_PD.png'), 'Resolution', 200);

% 圖 3：PI 控制 20/((s+1)(s+4))
G  = 20/((s+1)*(s+4));
T0 = feedback(G, 1);
T1 = minreal(feedback(pid(0.4, 0.4)*G, 1));
S  = stepinfo(T1);
fprintf('只有 P (Kp = 1)：穩態誤差 = %.3f\n', 1-dcgain(T0));
fprintf('PI：穩態誤差 = %.3f, Mp = %.1f%%, Ts = %.2f s\n', 1-dcgain(T1), S.Overshoot, S.SettlingTime);
[Ca, info] = pidtune(G, 'PI');  Sa = stepinfo(feedback(Ca*G, 1));
fprintf('pidtune：Kp = %.3f, Ki = %.3f, PM = %.0f 度, Mp = %.1f%%, Ts = %.2f s\n', ...
        Ca.Kp, Ca.Ki, info.PhaseMargin, Sa.Overshoot, Sa.SettlingTime);
t = (0:0.01:5)';
figure('Theme', 'light', 'Position', [100 100 760 380]);
plot(t, step(T0, t), t, step(T1, t)); hold on; yline(1, 'k--');
grid on; ylim([0 1.2]); xlabel('t (s)'); ylabel('y(t)  ');
legend('只有 P：Kp = 1', 'PI：Kp = Ki = 0.4', '目標', 'Location', 'southeast'); title('加上 I：穩態誤差變 0');
exportgraphics(gcf, fullfile(outdir, 'fig3_PI.png'), 'Resolution', 200);

% 圖 4：超前補償 20/(s(s+2)(s+4))
G  = 20/(s*(s+2)*(s+4));
Gc = 10*(s+2)/(s+20);
L  = {G, minreal(Gc*G)};  tag = {'補償前', '補償後'};
t  = (0:0.01:10)';  w = logspace(-1, 2, 500)';
figure('Theme', 'light', 'Position', [100 100 1000 400]);
tiledlayout(1, 2, 'TileSpacing', 'compact');
ax1 = nexttile; hold(ax1, 'on');  ax2 = nexttile; hold(ax2, 'on');
for n = 1:2
    [Gm, Pm, ~, wc] = margin(L{n});  T = feedback(L{n}, 1);  S = stepinfo(T);
    fprintf('%s：Kv = %.2f, PM = %.1f 度 (w = %.2f), GM = %.1f dB, Mp = %.1f%%, Ts = %.2f s\n', ...
            tag{n}, dcgain(minreal(s*L{n})), Pm, wc, 20*log10(Gm), S.Overshoot, S.SettlingTime);
    [~, p] = bode(L{n}, w);
    plot(ax1, w, squeeze(p));  plot(ax2, t, step(T, t));
    h(n) = xline(ax1, wc, ':', 'LineWidth', 1.2, 'HandleVisibility', 'off'); %#ok<SAGROW>
end
set(ax1, 'XScale', 'log'); yline(ax1, -180, 'k', 'HandleVisibility', 'off');
grid(ax1, 'on'); box(ax1, 'on'); ylim(ax1, [-270 -80]); yticks(ax1, -270:45:-90);
xlabel(ax1, '\omega (rad/s)'); ylabel(ax1, '相位 (度)  '); title(ax1, '相位（點線是 0 dB 頻率）');
legend(ax1, tag, 'Location', 'southwest');
grid(ax2, 'on'); box(ax2, 'on'); xlabel(ax2, 't (s)'); ylabel(ax2, 'y(t)  '); title(ax2, '閉迴路步階響應');
legend(ax2, tag, 'Location', 'southeast');
exportgraphics(gcf, fullfile(outdir, 'fig4_lead.png'), 'Resolution', 200);
