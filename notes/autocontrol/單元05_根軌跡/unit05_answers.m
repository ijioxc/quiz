% 單元 5 練習的驗算（先自己算完再看）
clear;

% 練習 1：K/(s(s+1)(s+5))
sb = max(roots([3 12 5]));  Kb = -(sb^3 + 6*sb^2 + 5*sb);
[Kc, ~, wc] = margin(zpk([], [0 -1 -5], 1));
fprintf('練習 1：分離點 s = %.3f，K = %.3f\n', sb, Kb);
disp('  此時的極點（有兩個重合）：'); disp(roots([1 6 5 Kb]));
fprintf('練習 1：與虛軸交點 K = %.3f，s = ±%.3fj\n', Kc, wc);

% 練習 2：K/(s(s+6))，zeta = 0.707
p = roots([1 6 18]);
fprintf('練習 2：K = 18 時極點 = %.3f ± %.3fj，zeta = %.3f\n', real(p(1)), abs(imag(p(1))), -real(p(1))/abs(p(1)));
