// Add a problem: copy one [question, hint] pair and edit it. Add new ones at the end.
const PROBLEMS=[
[String.raw`Let $f:\mathbb{R}\to\mathbb{R}$ be a function such that there exists $M\gt 0$ satisfying
\[|f(x_1+x_2+\cdots+x_n)-f(x_1)-f(x_2)-\cdots-f(x_n)|\le M\]
for any $n$ reals $x_1,x_2,\dots,x_n$. Show that $f(x+y)=f(x)+f(y)$ for all $x,y\in\mathbb{R}$.`,
String.raw`Apply the condition to $2n$ numbers ($n$ copies of $x$ and $n$ copies of $y$), and again to $n$ copies of $x+y$. Both sums equal $n(x+y)$. Subtract the two inequalities, divide by $n$, and let $n\to\infty$.`],
[String.raw`Does there exist a non-constant function $f:(1,\infty)\to\mathbb{R}$ satisfying
\[f(x)=f\left(\frac{x^2+1}{2}\right)\quad\forall\,x\gt 1\]
and such that $\displaystyle\lim_{x\to\infty}f(x)$ exists?`,
String.raw`Set $x_0=x$ and $x_{k+1}=\frac{x_k^2+1}{2}$. Show $x_{k+1}-x_k=\frac{(x_k-1)^2}{2}$, so the sequence increases. Can it converge to a finite limit? Then compare $f(x)$ with $f(x_k)$.`],
[String.raw`Let $a\in(0,1)$ be a real and $f:\mathbb{R}\to\mathbb{R}$ a function satisfying
<ul><li>$\displaystyle\lim_{x\to 0}f(x)=0$</li><li>$\displaystyle\lim_{x\to\infty}\frac{f(x)-f(ax)}{x}=0$</li></ul>
Prove that $\displaystyle\lim_{x\to\infty}\frac{f(x)}{x}=0$.`,
String.raw`Fix $\varepsilon\gt 0$ and pick $X$ with $|f(y)-f(ay)|\le\varepsilon y$ for all $y\ge X$. For large $x$, telescope $f(x)-f(a^kx)$ until $a^kx$ first drops below $X$, and bound the sum by a geometric series. You also need $f$ bounded on $[aX,X]$, which holds for continuous $f$.`],
[String.raw`Suppose $f:\mathbb{R}\to\mathbb{R}$ is a function such that
\[\lim_{x\to 0}\,(f(x)+f(2x))=0.\]
Does $\displaystyle\lim_{x\to 0}f(x)=0$ necessarily hold? If not, give an example.`,
String.raw`Look for $f$ with $f(2x)=-f(x)$. A function of $\log_2|x|$ that changes sign when $\log_2|x|$ increases by $1$ will work. Check that its limit at $0$ does not exist.`],
[String.raw`Let $f,g:\mathbb{R}\to\mathbb{R}$ be periodic functions such that
\[\lim_{x\to\infty}(f(x)-g(x))=0.\]
Show that $f\equiv g$, i.e. $f(x)=g(x)$ for all real $x$.`,
String.raw`Let $T$ and $S$ be periods of $f$ and $g$. Show $f(x+mS)\to g(x)$ and $g(x+nT)\to f(x)$. Then evaluate $f-g$ at $x+mS+nT$ and let $m,n\to\infty$.`]
];
