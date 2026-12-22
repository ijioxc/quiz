function [R, n] = routh_table(p)
% 建立 Routh 表。p 是分母係數（高次到低次），n 是第一行變號次數
% 只處理一般情形；第一行出現 0 時會報錯，需改用手算的特殊處理
N = numel(p);  m = ceil(N/2);
R = zeros(N, m);
R(1, 1:numel(p(1:2:end))) = p(1:2:end);
R(2, 1:numel(p(2:2:end))) = p(2:2:end);
for i = 3:N
    if abs(R(i-1,1)) < 1e-9, error('第一行出現 0，屬於特殊情形'); end
    for j = 1:m-1
        R(i,j) = (R(i-1,1)*R(i-2,j+1) - R(i-2,1)*R(i-1,j+1)) / R(i-1,1);
    end
end
n = sum(diff(sign(R(:,1))) ~= 0);
end
