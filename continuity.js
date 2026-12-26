// Add a problem: copy one [question, hint] pair and edit it. Add new ones at the end.
const PROBLEMS=[
[String.raw`Let $f:[0,1]\to[0,1]$ be a continuous function. Prove that $f$ has a fixed point, i.e. there exists $x\in[0,1]$ such that $f(x)=x$.`,
String.raw`Apply the intermediate value theorem to $g(x)=f(x)-x$. What are the signs of $g(0)$ and $g(1)$?`],
[String.raw`Find all continuous functions $f:\mathbb{R}\to\mathbb{R}$ satisfying $f(0)=1$ and
\[f(2x)-f(x)=x\quad\forall\,x\in\mathbb{R}.\]`,
String.raw`Rewrite the equation as $f(x)-f(x/2)=x/2$ and telescope: $f(x)=f(x/2^n)+x\left(\tfrac12+\tfrac14+\cdots+\tfrac1{2^n}\right)$. Let $n\to\infty$ and use continuity at $0$.`],
[String.raw`Let $f:\mathbb{R}\to\mathbb{R}$ be a continuous function satisfying $f(x)^2=1$ for all $x\in(0,1)$. Prove that either $f\equiv 1$ or $f\equiv -1$.`,
String.raw`Since $f(x)^2=1$, $f$ only takes the values $\pm1$. If it took both values, what would the intermediate value theorem give you between them?`],
[String.raw`Suppose $f:\mathbb{R}\to\mathbb{R}$ is a continuous function satisfying $f(x)=f(x^2)$ for all $x\in\mathbb{R}$. Prove that $f$ is constant.`,
String.raw`For $|x|\lt1$, iterate: $f(x)=f(x^{2^n})\to f(0)$. For $x\gt1$, use $f(x)=f(x^{1/2^n})$ and continuity at $1$. Also note $f(-x)=f(x^2)=f(x)$.`],
[String.raw`Let $f:\mathbb{R}\to\mathbb{R}$ be a continuous decreasing function. Prove that the system
\[x=f(y),\quad y=f(z),\quad z=f(x)\]
has a unique solution.`,
String.raw`Suppose $(x,y,z)$ is a solution and $x\ge y$. Apply $f$ (which reverses order) around the cycle to get $x=y=z$. Then $x=f(x)$ has exactly one solution because $f(x)-x$ is strictly decreasing and continuous.`],
[String.raw`Let $f:\mathbb{R}\to\mathbb{R}$ be a continuous function such that $|f(x)-f(y)|\ge|x-y|$ for all reals $x,y$. Prove that $f$ is surjective.`,
String.raw`First show $f$ is injective, hence strictly monotone. Then $|f(x)-f(0)|\ge|x|$ shows $f(x)\to\pm\infty$ as $x\to\pm\infty$ (in some order). Finish with the intermediate value theorem.`],
[String.raw`Prove that if $f:[a,b]\to\mathbb{R}$ is one-to-one and has the intermediate value property, then $f$ is strictly monotone.`,
String.raw`Suppose $f$ is not monotone. Then there are $p\lt q\lt r$ with $f(q)$ larger than both $f(p)$ and $f(r)$, or smaller than both. Use the intermediate value property on $[p,q]$ and $[q,r]$ to find two different points with the same value.`],
[String.raw`Prove that there is no continuous function $f:\mathbb{R}\to\mathbb{R}$ that takes every value exactly twice.`,
String.raw`Pick a value $y$ taken at two points $p\lt q$ and look at the maximum or minimum of $f$ on $[p,q]$. Count how many times values slightly beyond that extreme are taken, using the intermediate value theorem on each side of the extreme point.`],
[String.raw`Let $f:\mathbb{R}\to\mathbb{R}$ be a continuous function satisfying
\[f(x+y)=f(x)+f(y)\quad\forall\,x,y\in\mathbb{R}.\]
Prove that there exists a real number $a$ such that $f(x)=ax$ for all real $x$.`,
String.raw`Show $f(n)=nf(1)$ for integers, then $f(p/q)=\tfrac pq f(1)$ for rationals. Both $f(x)$ and $f(1)x$ are continuous and agree on the dense set $\mathbb{Q}$.`],
[String.raw`Find all continuous functions $f:\mathbb{R}\to\mathbb{R}$ such that
\[x-y\in\mathbb{Q}\iff f(x)-f(y)\in\mathbb{Q}.\]`,
String.raw`For rational $r$, the map $x\mapsto f(x+r)-f(x)$ is continuous and takes only rational values, so it is constant. Conclude $f(x)=ax+b$ with $a$ rational, then decide which $a$ really work.`],
[String.raw`Let $f:\mathbb{R}\to\mathbb{R}$ be a continuous function. A point $x$ is called a <em>shadow point</em> if there exists a point $y\gt x$ such that $f(y)\gt f(x)$. Let $a\lt b$ be real numbers and suppose that
<ul><li>all the points of the open interval $I=(a,b)$ are shadow points;</li><li>$a$ and $b$ are not shadow points.</li></ul>
Prove that<br>(a) $f(x)\le f(b)$ for all $a\lt x\lt b$;<br>(b) $f(a)=f(b)$.`,
String.raw`(a) Suppose $f(x)\gt f(b)$ for some $x\in(a,b)$. Take the maximum of $f$ on $[x,b]$ and use that it is attained at a shadow point while $b$ is not. (b) One inequality comes from $a$ not being a shadow point. For the other, use (a) and continuity at $a$.`]
];
