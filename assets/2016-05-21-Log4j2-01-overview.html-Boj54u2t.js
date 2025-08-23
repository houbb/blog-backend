import{_ as i}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as n,a,o as e}from"./app-29HiLJr3.js";const l={};function t(r,s){return e(),n("div",null,s[0]||(s[0]=[a(`<h1 id="拓展阅读" tabindex="-1"><a class="header-anchor" href="#拓展阅读"><span>拓展阅读</span></a></h1><p><a href="https://houbb.github.io/2016/05/21/Log4j2-01-overview" target="_blank" rel="noopener noreferrer">Log4j2 系统学习</a></p><p><a href="https://houbb.github.io/2018/11/19/logback-01-intro" target="_blank" rel="noopener noreferrer">Logback 系统学习</a></p><p><a href="https://houbb.github.io/2018/08/27/slf4j" target="_blank" rel="noopener noreferrer">Slf4j</a></p><p><a href="https://houbb.github.io/2018/08/27/slf4j-02-logback" target="_blank" rel="noopener noreferrer">Slf4j-02-slf4j 与 logback 整合</a></p><p><a href="https://houbb.github.io/2018/12/06/slf4j-mdc" target="_blank" rel="noopener noreferrer">SLF4j MDC-日志添加唯一标识</a></p><p><a href="https://houbb.github.io/2023/07/25/distributed-trace-06-log4j2-slf4j" target="_blank" rel="noopener noreferrer">分布式链路追踪-05-mdc 等信息如何跨线程? Log4j2 与 logback 的实现方式</a></p><p><a href="https://houbb.github.io/2023/08/06/auto-log-01-overview" target="_blank" rel="noopener noreferrer">日志开源组件（一）java 注解结合 spring aop 实现自动输出日志</a></p><p><a href="https://houbb.github.io/2023/08/06/auto-log-02-trace-id" target="_blank" rel="noopener noreferrer">日志开源组件（二）注解结合 spring aop 实现日志traceId唯一标识</a></p><p><a href="https://houbb.github.io/2023/08/06/auto-log-03-filter" target="_blank" rel="noopener noreferrer">日志开源组件（三）java 注解结合 spring aop 自动输出日志新增拦截器与过滤器</a></p><p><a href="https://houbb.github.io/2023/08/06/auto-log-04-dynamic-aop" target="_blank" rel="noopener noreferrer">日志开源组件（四）如何动态修改 spring aop 切面信息？让自动日志输出框架更好用</a></p><p><a href="https://houbb.github.io/2023/08/06/auto-log-05-dubbo-interceptor" target="_blank" rel="noopener noreferrer">日志开源组件（五）如何将 dubbo filter 拦截器原理运用到日志拦截器中？</a></p><p><a href="https://houbb.github.io/2023/08/06/auto-log-06-adaptive" target="_blank" rel="noopener noreferrer">日志开源组件（六）Adaptive Sampling 自适应采样</a></p><blockquote><p><a href="https://mp.weixin.qq.com/s/rkSvXxiiLGjl3S-ZOZCr0Q" target="_blank" rel="noopener noreferrer">阅读更多</a></p></blockquote><h1 id="slf4j" tabindex="-1"><a class="header-anchor" href="#slf4j"><span>slf4j</span></a></h1><p>Java的简单日志Facade (SLF4J)充当各种日志框架的简单Facade或抽象 (e.g. java.util.logging, logback, log4j)</p><p>允许最终用户在部署时插入所需的日志框架。</p><blockquote><p><a href="http://www.slf4j.org/" target="_blank" rel="noopener noreferrer">slf4j</a></p></blockquote><h1 id="log4j2" tabindex="-1"><a class="header-anchor" href="#log4j2"><span>log4j2</span></a></h1><p>Apache Log4j 2是Log4j的升级版，在其前身Log4j 1.x的基础上提供了重大改进。</p><p>并提供了Logback中可用的许多改进，同时修复了Logback架构中的一些固有问题。</p><blockquote><p><a href="http://logging.apache.org/log4j/2.x" target="_blank" rel="noopener noreferrer">log4j2</a></p></blockquote><p>只需使用<strong>log4j2</strong>而不是log4j和logback，原因如下。</p><ul><li><p>Log4j 1。x和Logback将在重新配置时丢失事件。Log4j 2则不会。</p></li><li><p>在多线程场景下，异步logger具有10倍高的吞吐量和</p></li></ul><p>延迟比Log4j 1低几个数量级。x和Logback。</p><ul><li>Log4jX有已知的死锁问题。其中许多在Logback中是固定的，但是</li></ul><p>许多Logback类仍然需要相当高级别的同步。</p><ul><li><a href="http://logging.apache.org/log4j/2.x/manual/index.html" target="_blank" rel="noopener noreferrer">others</a>...</li></ul><h2 id="hello-world" tabindex="-1"><a class="header-anchor" href="#hello-world"><span>Hello world</span></a></h2><ul><li>pom.xml</li></ul><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">  </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.apache.logging.log4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    log4j-api</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    2.6.1</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">  </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">  </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.apache.logging.log4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    log4j-core</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    2.6.1</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ul><li>App.java</li></ul><div class="language-java line-numbers-mode" data-highlighter="shiki" data-ext="java" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">// Import log4j classes.</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">import</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> org.apache.logging.log4j.Logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">import</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> org.apache.logging.log4j.LogManager</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">public</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> class</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> App</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> {</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    static</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> final</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> Logger</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> logger </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;"> LogManager</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">getLogger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">App</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">class</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    public</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> static</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> void</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> main</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;">String</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">[] </span><span style="--shiki-light:#383A42;--shiki-light-font-style:inherit;--shiki-dark:#E06C75;--shiki-dark-font-style:italic;">args</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">)</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> {</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">        logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">trace</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&quot;Entering application.&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;">        Bar</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> bar</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;"> =</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> new</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> Bar</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">();</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">        if</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> (</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">!</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">bar</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">doIt</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">()) {</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">            logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">error</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&quot;Didn&#39;t do it.&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">        }</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">        logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">trace</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&quot;Exiting application.&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    }</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ul><li>Bar.java</li></ul><div class="language-java line-numbers-mode" data-highlighter="shiki" data-ext="java" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">public</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> class</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> Bar</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> {</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    static</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> final</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> Logger</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> logger </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;"> LogManager</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">getLogger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">Bar</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">class</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">getName</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">());</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    public</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> boolean</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> doIt</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">()</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> {</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">        logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">entry</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">();</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">        logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">error</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&quot;Did it again!&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">        return</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;"> logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">exit</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">false</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    }</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ul><li>result</li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>ERROR StatusLogger No log4j2 configuration file found. Using default configuration: logging only errors to the console.</span></span>
<span class="line"><span>11:11:34.539 [main] ERROR com.ryo.logger.Bar - Did it again!</span></span>
<span class="line"><span>11:11:34.540 [main] ERROR com.ryo.logger.App - Didn&#39;t do it.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Process finished with exit code 0</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ul><li>add log4j2.xml as following into classpath</li></ul><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><ul><li>and the result is:</li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>11:22:58.433 [main] TRACE com.ryo.logger.App - Entering application.</span></span>
<span class="line"><span>11:22:58.437 [main] TRACE com.ryo.logger.Bar - entry</span></span>
<span class="line"><span>11:22:58.438 [main] ERROR com.ryo.logger.Bar - Did it again!</span></span>
<span class="line"><span>11:22:58.438 [main] TRACE com.ryo.logger.Bar - exit with(false)</span></span>
<span class="line"><span>11:22:58.438 [main] ERROR com.ryo.logger.App - Didn&#39;t do it.</span></span>
<span class="line"><span>11:22:58.438 [main] TRACE com.ryo.logger.App - Exiting application.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Process finished with exit code 0</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="additivity" tabindex="-1"><a class="header-anchor" href="#additivity"><span>Additivity</span></a></h2><p>也许需要消除除&#39; com.ryo.logger.Bar &#39;之外的所有TRACE输出，</p><p>解决方案是向配置中添加一个新的记录器定义</p><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><ul><li>result</li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>12:11:43.095 [main] TRACE com.ryo.logger.Bar - entry</span></span>
<span class="line"><span>12:11:43.095 [main] TRACE com.ryo.logger.Bar - entry</span></span>
<span class="line"><span>12:11:43.096 [main] ERROR com.ryo.logger.Bar - Did it again!</span></span>
<span class="line"><span>12:11:43.096 [main] ERROR com.ryo.logger.Bar - Did it again!</span></span>
<span class="line"><span>12:11:43.096 [main] TRACE com.ryo.logger.Bar - exit with(false)</span></span>
<span class="line"><span>12:11:43.096 [main] TRACE com.ryo.logger.Bar - exit with(false)</span></span>
<span class="line"><span>12:11:43.096 [main] ERROR com.ryo.logger.App - Didn&#39;t do it.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Process finished with exit code 0</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>Notice that the trace messages from &#39;com.ryo.logger.Bar&#39; appear twice.</p><p>change</p><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>into</p><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>and result will be</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>12:16:34.921 [main] TRACE com.ryo.logger.Bar - entry</span></span>
<span class="line"><span>12:16:34.923 [main] ERROR com.ryo.logger.Bar - Did it again!</span></span>
<span class="line"><span>12:16:34.923 [main] TRACE com.ryo.logger.Bar - exit with(false)</span></span>
<span class="line"><span>12:16:34.923 [main] ERROR com.ryo.logger.App - Didn&#39;t do it.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Process finished with exit code 0</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>一旦事件到达将其相加性设置为false的记录器，该事件将不会传递给其任何父记录器。</p><p>不管它们的可加性设置如何。</p><p>给定记录器的每个启用的日志记录请求将被转发到该记录器的LoggerConfig中的所有appeners以及LoggerConfig的父appeners。</p><p>可以通过在配置文件中的Logger声明中设置 <code>additivity=&quot;false&quot;</code> 来覆盖此默认行为，以便Appender累积不再是加法。</p><h2 id="use-with-junit" tabindex="-1"><a class="header-anchor" href="#use-with-junit"><span>Use with junit</span></a></h2><div class="language-java line-numbers-mode" data-highlighter="shiki" data-ext="java" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">import</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> junit.framework.TestCase</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">import</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> org.apache.logging.log4j.LogManager</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">import</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> org.apache.logging.log4j.Logger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">public</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> class</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> BaseTest</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> extends</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> TestCase</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> {</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">    protected</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> static</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> final</span><span style="--shiki-light:#C18401;--shiki-dark:#E5C07B;"> Logger</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> logger </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;"> LogManager</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">getLogger</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">BaseTest</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">class</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="normal-example" tabindex="-1"><a class="header-anchor" href="#normal-example"><span>Normal Example</span></a></h2><blockquote><p><a href="http://blog.csdn.net/jiangguilong2000/article/details/11397557" target="_blank" rel="noopener noreferrer">summary zh_CN</a></p></blockquote><blockquote><p><a href="http://www.cnblogs.com/tqsummer/archive/2011/01/10/1932063.html" target="_blank" rel="noopener noreferrer">log4j set zh_CN</a></p></blockquote><ul><li>用户目录占位符: <code>\${sys:user.home}</code></li></ul><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">        src/log</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">        \${LOG_HOME}/backup</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">        global</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">        </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">        controller</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h1 id="architecture" tabindex="-1"><a class="header-anchor" href="#architecture"><span>Architecture</span></a></h1><blockquote><p><a href="http://logging.apache.org/log4j/2.x/manual/architecture.html" target="_blank" rel="noopener noreferrer">Architecture</a></p></blockquote><h2 id="log-levels" tabindex="-1"><a class="header-anchor" href="#log-levels"><span>Log Levels</span></a></h2><p>过滤级别：</p><pre><code>    Event Level
    LoggerConfig Level


    &amp;#160;
    TRACE
    DEBUG
    INFO
    WARN
    ERROR
    FATAL
    OFF


    ALL
    YES
    YES
    YES
    YES
    YES
    YES
    NO


    TRACE
    YES
    NO
    NO
    NO
    NO
    NO
    NO


    DEBUG
    YES
    YES
    NO
    NO
    NO
    NO
    NO


    INFO
    YES
    YES
    YES
    NO
    NO
    NO
    NO


    WARN
    YES
    YES
    YES
    YES
    NO
    NO
    NO


    ERROR
    YES
    YES
    YES
    YES
    YES
    NO
    NO


    FATAL
    YES
    YES
    YES
    YES
    YES
    YES
    NO


    OFF
    NO
    NO
    NO
    NO
    NO
    NO
    NO
</code></pre><h2 id="layout" tabindex="-1"><a class="header-anchor" href="#layout"><span>Layout</span></a></h2><p>通常情况下，用户不仅希望自定义输出目的地，还希望自定义输出格式。</p><p>例如，带有转换模式 <code>%r [%t] %-5p %c - %m%n</code> 的PatternLayout将输出类似于以下内容:</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>176 [main] INFO  org.foo.Bar - Located nearest gas station.</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p><a href="http://logging.apache.org/log4j/2.x/manual/layouts.html" target="_blank" rel="noopener noreferrer">layout</a>用于各种用例，如JSON、XML、HTML和Syslog(包括新的RFC 5424版本)。</p><pre><code>    参数说明例子





    
        %c
    
    列出logger名字空间的全称，如果加上{&amp;lt;层数&amp;gt;}表示列出从最内层算起的指定层数的名字空间
    
        log4j配置文件参数举例
    
    
        输出显示媒介
    


    假设当前logger名字空间是&quot;a.b.c&quot;


    %c
    a.b.c


    %c{2}
    b.c


    %20c
    （若名字空间长度小于20，则左边用空格填充）


    %-20c
    （若名字空间长度小于20，则右边用空格填充）


    %.30c
    （若名字空间长度超过30，截去多余字符）


    %20.30c
    （若名字空间长度小于20，则左边用空格填充；若名字空间长度超过30，截去多余字符）


    %-20.30c
    （若名字空间长度小于20，则右边用空格填充；若名字空间长度超过30，截去多余字符）


    
        %C
    
    列出调用logger的类的全名（包含包路径）
    假设当前类是&quot;org.apache.xyz.SomeClass&quot;


    %C
    org.apache.xyz.SomeClass


    %C{1}
    SomeClass


    
        %d
    
    显示日志记录时间，{&amp;lt;日期格式&amp;gt;}使用ISO8601定义的日期格式
    %d{yyyy/MM/dd HH:mm:ss,SSS}
    2005/10/12 22:23:30,117


    %d{ABSOLUTE}
    22:23:30,117


    %d{DATE}
    12 Oct 2005 22:23:30,117


    %d{ISO8601}
    2005-10-12 22:23:30,117


    
        %F
    
    显示调用logger的源文件名
    %F
    MyClass.java


    
        %l
    
    输出日志事件的发生位置，包括类目名、发生的线程，以及在代码中的行数
    %l
    MyClass.main(MyClass.java:129)


    
        %L
    
    显示调用logger的代码行
    %L
    129


    
        %m
    
    显示输出消息
    %m
    This is a message for debug. 


    
        %M
    
    显示调用logger的方法名
    %M
    main


    
        %n
    
    当前平台下的换行符
    %n
    Windows平台下表示rnUNIX平台下表示n


    
        %p
    
    显示该条日志的优先级
    %p
    INFO


    
        %r
    
    显示从程序启动时到记录该条日志时已经经过的毫秒数
    %r
    1215


    
        %t
    
    输出产生该日志事件的线程名
    %t
    MyClass


    
        %x
    
    按NDC（Nested Diagnostic Context，线程堆栈）顺序输出日志
    假设某程序调用顺序是MyApp调用com.foo.Bar


    %c %x - %m%n
    MyApp - Call com.foo.Bar.com.foo.Bar - Log in BarMyApp - Return to MyApp. 


    
        %X
    
    按MDC（Mapped Diagnostic Context，线程映射表）输出日志。通常用于多个客户端连接同一台服务器，方便服务器区分是那个客户端访问留下来的日志。
    %X{5}
    （记录代号为5的客户端的日志）


    
        %%
    
    显示一个百分号
    %%
    %
</code></pre><h1 id="slf4j-1" tabindex="-1"><a class="header-anchor" href="#slf4j-1"><span>Slf4j</span></a></h1><p>虽然合并会降低速度,但是有时需要支持这种标准。</p><blockquote><p><a href="http://blog.csdn.net/clementad/article/details/44625787" target="_blank" rel="noopener noreferrer">Slf4j+log4j2</a></p></blockquote><blockquote><p><a href="http://blog.csdn.net/heyutao007/article/details/50371668" target="_blank" rel="noopener noreferrer">slf4j+log4j2</a></p></blockquote><div class="language-xml line-numbers-mode" data-highlighter="shiki" data-ext="xml" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.apache.logging.log4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    log4j-api</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    2.2</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.apache.logging.log4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    log4j-core</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    2.2</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.apache.logging.log4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    log4j-slf4j-impl</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    2.2</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;"> </span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.apache.logging.log4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    log4j-jcl</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    2.2</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    org.slf4j</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    slf4j-api</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">    1.7.10</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,81)]))}const d=i(l,[["render",t]]),o=JSON.parse('{"path":"/posts/Log/2016-05-21-Log4j2-01-overview.html","title":"Log4j2-01-log4j2 hello world 入门使用","lang":"zh-CN","frontmatter":{"title":"Log4j2-01-log4j2 hello world 入门使用","date":"2016-05-21T00:00:00.000Z","categories":["Log"],"tags":["log","apache","log4j2"],"published":true,"description":"拓展阅读 Log4j2 系统学习 Logback 系统学习 Slf4j Slf4j-02-slf4j 与 logback 整合 SLF4j MDC-日志添加唯一标识 分布式链路追踪-05-mdc 等信息如何跨线程? Log4j2 与 logback 的实现方式 日志开源组件（一）java 注解结合 spring aop 实现自动输出日志 日志开源组件（...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-backend/posts/Log/2016-05-21-Log4j2-01-overview.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"Log4j2-01-log4j2 hello world 入门使用"}],["meta",{"property":"og:description","content":"拓展阅读 Log4j2 系统学习 Logback 系统学习 Slf4j Slf4j-02-slf4j 与 logback 整合 SLF4j MDC-日志添加唯一标识 分布式链路追踪-05-mdc 等信息如何跨线程? Log4j2 与 logback 的实现方式 日志开源组件（一）java 注解结合 spring aop 实现自动输出日志 日志开源组件（..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:47:42.000Z"}],["meta",{"property":"article:tag","content":"log"}],["meta",{"property":"article:tag","content":"apache"}],["meta",{"property":"article:tag","content":"log4j2"}],["meta",{"property":"article:published_time","content":"2016-05-21T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:47:42.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"Log4j2-01-log4j2 hello world 入门使用\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2016-05-21T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:47:42.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834462000,"updatedTime":1755834462000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":10.2,"words":3061},"filePathRelative":"posts/Log/2016-05-21-Log4j2-01-overview.md","localizedDate":"2016年5月21日","excerpt":"\\n<p><a href=\\"https://houbb.github.io/2016/05/21/Log4j2-01-overview\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">Log4j2 系统学习</a></p>\\n<p><a href=\\"https://houbb.github.io/2018/11/19/logback-01-intro\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">Logback 系统学习</a></p>\\n<p><a href=\\"https://houbb.github.io/2018/08/27/slf4j\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">Slf4j</a></p>","autoDesc":true}');export{d as comp,o as data};
