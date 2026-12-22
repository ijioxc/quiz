% 單元 7 練習的驗算（先自己算完再看）
clear;
s = tf('s');

% 練習 1：1/(s(s+2))，PD，Kp = 16、Kd = 2
T = feedback(pid(16, 0, 2)/(s*(s+2)), 1);  S = stepinfo(T);
p = pole(T);
fprintf('練習 1：極點 = %.3f ± %.3fj，wn = %.3f，zeta = %.3f，Mp = %.1f%%\n', ...
        real(p(1)), abs(imag(p(1))), abs(p(1)), -real(p(1))/abs(p(1)), S.Overshoot);

% 練習 2：10/((s+2)(s+5))，PI，Kp = 2.5、Ki = 5
T = minreal(feedback(pid(2.5, 5)*10/((s+2)*(s+5)), 1));  S = stepinfo(T);
p = pole(T);
fprintf('練習 2：wn = %.3f，zeta = %.3f，穩態誤差 = %.3f，Mp = %.1f%%\n', ...
        abs(p(1)), -real(p(1))/abs(p(1)), abs(1-dcgain(T)), S.Overshoot);
