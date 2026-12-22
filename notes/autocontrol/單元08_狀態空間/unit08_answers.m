% 單元 8 練習的驗算（先自己算完再看）
clear;

% 練習 1：y'' + 5y' + 6y = 3u
A = [0 1; -6 -5];  B = [0; 3];  C = [1 0];
fprintf('練習 1：特徵值 = %s\n', mat2str(sort(eig(A))', 4));
fprintf('練習 1：可控性矩陣 = %s，行列式 = %g\n', mat2str(ctrb(A, B)), det(ctrb(A, B)));

% 練習 2：極點配置到 -5、-6
K = place(A, B, [-5 -6]);
N = 1/(C*((-(A-B*K))\B));
fprintf('練習 2：K = %s，N = %.3f\n', mat2str(K, 4), N);
fprintf('練習 2：閉迴路極點 = %s，直流增益 = %.3f\n', mat2str(sort(eig(A-B*K))', 4), dcgain(ss(A-B*K, B*N, C, 0)));
