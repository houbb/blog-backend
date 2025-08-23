import{_ as s}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,a as e,o as i}from"./app-BGdumKby.js";const l={};function p(r,n){return i(),a("div",null,n[0]||(n[0]=[e(`<h1 id="定义线程" tabindex="-1"><a class="header-anchor" href="#定义线程"><span>定义线程</span></a></h1><blockquote><p>实现线程的方式，上一章中已经提到。下面使用实现Runnable的方式</p></blockquote><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>/**</span></span>
<span class="line"><span> * Created by 侯彬彬 on 2016/4/14.</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>public class NumCounter implements Runnable {</span></span>
<span class="line"><span>    private static int count = 0;</span></span>
<span class="line"><span>    private final int id = count++;     //</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    protected  int size = 5;      //默认计算数量</span></span>
<span class="line"><span>    public NumCounter() {</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    public NumCounter(int size) {</span></span>
<span class="line"><span>        this.size = size;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    /**</span></span>
<span class="line"><span>     * 当前状态</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    protected void status() {</span></span>
<span class="line"><span>        System.out.println(&quot;#&quot;+id+&quot; count: &quot; + size);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    @Override</span></span>
<span class="line"><span>    public void run() {</span></span>
<span class="line"><span>        while(size-- &gt; 0) {</span></span>
<span class="line"><span>            status();</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        System.out.println(&quot;#&quot;+id+&quot; counter has done!&quot;);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>测试类</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>/**</span></span>
<span class="line"><span> * Created by 侯彬彬 on 2016/4/14.</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>public class Main {</span></span>
<span class="line"><span>    public static void main(String[] args) {</span></span>
<span class="line"><span>        NumCounter numCounter = new NumCounter();</span></span>
<span class="line"><span>        numCounter.run();       //此方法并无特殊之处</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>结果</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>#0 count: 4</span></span>
<span class="line"><span>#0 count: 3</span></span>
<span class="line"><span>#0 count: 2</span></span>
<span class="line"><span>#0 count: 1</span></span>
<span class="line"><span>#0 count: 0</span></span>
<span class="line"><span>#0 counter has done!</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p><strong>run()只是相当于普通的方法，并没有开启线程</strong>。如果想开启线程，如下。</p></blockquote><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>/**</span></span>
<span class="line"><span> * Created by 侯彬彬 on 2016/4/14.</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>public class Main {</span></span>
<span class="line"><span>    public static void main(String[] args) {</span></span>
<span class="line"><span>//        NumCounter numCounter = new NumCounter();</span></span>
<span class="line"><span>//        numCounter.run();       //此方法并无特殊之处</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        for(int i = 0; i  **Executor可以为我们管理Thread，从而简化并发编程。**</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>java.util.concurrent<br> 接口 Executor</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>上代码</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>/**</p><ul><li><p>Created by 侯彬彬 on 2016/4/14.<br> */<br> public class ExecutorsDemo {<br> public static void main(String[] args) {<br> final int size = 4;<br> ExecutorService executorService = Executors.newCachedThreadPool();<br> // ExecutorService executorService = Executors.newFixedThreadPool(size);<br> // ExecutorService executorService = Executors.newSingleThreadExecutor();</p><pre><code> for(int i = 0; i  - newCachedThreadPool
</code></pre></li></ul><p>public static ExecutorService newCachedThreadPool()<br> 创建一个可<strong>根据需要创建新线程的线程池</strong>，但是在以前构造的线程可用时将重用它们。</p><ul><li>newFixedThreadPool<br> public static ExecutorService newFixedThreadPool(int nThreads)<br> 创建一个<strong>可重用固定线程数的线程池</strong>，以共享的无界队列方式来运行这些线程。</li><li>newSingleThreadExecutor<br> public static ExecutorService newSingleThreadExecutor()<br> 创建一个使用<strong>单个 worker 线程的 Executor</strong>，以无界队列方式来运行该线程。</li></ul><p>#有返回值的线程</p><blockquote><p>返回结果并且可能抛出异常的任务。实现者定义了一个不带任何参数的叫做 call 的方法。</p></blockquote><p>Callable 接口类似于 Runnable，两者都是为那些其实例可能被另一个线程执行的类设计的。但是 Runnable 不会返回结果，并且无法抛出经过检查的异常。</p><blockquote></blockquote><p><strong>如果希望线程返回结果，请选择Callable</strong></p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>/**</span></span>
<span class="line"><span> * Created by 侯彬彬 on 2016/4/14.</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>public class CallableDemo implements Callable {</span></span>
<span class="line"><span>    private String name;</span></span>
<span class="line"><span>    public CallableDemo(String name) {</span></span>
<span class="line"><span>        this.name = name;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    @Override</span></span>
<span class="line"><span>    public String call() throws Exception {</span></span>
<span class="line"><span>        return &quot;Name: &quot; + name;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>测试类</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>public static void main(String[] args) {</span></span>
<span class="line"><span>        ExecutorService executorService = Executors.newCachedThreadPool();</span></span>
<span class="line"><span>        for(int i = 0; i  future = executorService.submit(new CallableDemo(&quot;callTest-&quot;+i));</span></span>
<span class="line"><span>            try {</span></span>
<span class="line"><span>                System.out.println(future.get());</span></span>
<span class="line"><span>            } catch (InterruptedException e) {</span></span>
<span class="line"><span>                e.printStackTrace();</span></span>
<span class="line"><span>            } catch (ExecutionException e) {</span></span>
<span class="line"><span>                e.printStackTrace();</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>结果</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>Name: callTest-0</span></span>
<span class="line"><span>Name: callTest-1</span></span>
<span class="line"><span>Name: callTest-2</span></span>
<span class="line"><span>Name: callTest-3</span></span>
<span class="line"><span>Name: callTest-4</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>#休眠</p><blockquote><p>public static void sleep(long millis) throws InterruptedException<br> **在指定的毫秒数内让当前正在执行的线程休眠（暂停执行），此操作受到系统计时器和调度程序精度和准确性的影响。**该线程不丢失任何监视器的所属权。</p></blockquote><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>public class SleepNumCounter extends NumCounter {</span></span>
<span class="line"><span>    @Override</span></span>
<span class="line"><span>    public void run() {</span></span>
<span class="line"><span>        while(size-- &gt; 0) {</span></span>
<span class="line"><span>            status();</span></span>
<span class="line"><span>            try {</span></span>
<span class="line"><span>                Long time = 1000L;  //睡眠时间</span></span>
<span class="line"><span>                Thread.sleep(time);</span></span>
<span class="line"><span>//                TimeUnit.MICROSECONDS.sleep(time);</span></span>
<span class="line"><span>            } catch (InterruptedException e) {</span></span>
<span class="line"><span>                e.printStackTrace();</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>测试类</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>public static void main(String[] args) {</span></span>
<span class="line"><span>        ExecutorService executorService = Executors.newCachedThreadPool();</span></span>
<span class="line"><span>        for(int i = 0; i  睡眠也可以使用TimeUnit.MICROSECONDS.sleep(time)</span></span>
<span class="line"><span>&gt; </span></span>
<span class="line"><span>&gt; public enum TimeUnitextends EnumTimeUnit </span></span>
<span class="line"><span>&gt; 表示给定单元粒度的时间段，**它提供在这些单元中进行跨单元转换和执行计时及延迟操作的实用工具方法。**具体参考JDK。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 优先级</span></span>
<span class="line"><span>&gt; - public static final int **MAX_PRIORITY** 线程可以具有的最高优先级。</span></span>
<span class="line"><span>&gt; - public static final int **MIN_PRIORITY** 线程可以具有的最低优先级。</span></span>
<span class="line"><span>&gt; - public static final int **NORM_PRIORITY** 分配给线程的默认优先级。</span></span>
<span class="line"><span>&gt; - public final void **setPriority(int newPriority)** 更改线程的优先级。</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>/**</p><ul><li><p>Created by 侯彬彬 on 2016/4/14.<br> */<br> public class PriorityDemo {<br> public static void main(String[] args) {<br> ExecutorService executorService = Executors.newCachedThreadPool();</p><pre><code> Thread thread = new Thread(new NumCounter(1));
 Thread thread2 = new Thread(new NumCounter(2));
 Thread thread3 = new Thread(new NumCounter(10));

 thread.setPriority(Thread.MIN_PRIORITY);    //1
 thread2.setPriority(Thread.NORM_PRIORITY);  //5
 thread3.setPriority(Thread.MAX_PRIORITY);   //10

 executorService.execute(thread);
 executorService.execute(thread2);
 executorService.execute(thread3);

 executorService.shutdown();
</code></pre><p>}<br> }</p></li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>结果</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>#0 count: 0<br> #0 counter has done!<br> #2 count: 9<br> #2 count: 8<br> #2 count: 7<br> #2 count: 6<br> #2 count: 5<br> #1 count: 1<br> #2 count: 4<br> #1 count: 0<br> #2 count: 3<br> #1 counter has done!<br> #2 count: 2<br> #2 count: 1<br> #2 count: 0<br> #2 counter has done!</p><p>Process finished with exit code 0</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>#让步</span></span>
<span class="line"><span></span></span>
<span class="line"><span>&gt; public static void yield() **暂停当前正在执行的线程对象，并执行其他线程。**</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>/**</p><ul><li><p>Created by 侯彬彬 on 2016/4/14.<br> */<br> public class YieldDemo implements Runnable{</p><p>@Override<br> public void run() {<br> for (int i = 1; i yield()应该做的是让当前运行线程回到可运行状态，以允许具有相同优先级的其他线程获得运行机会。因此，使用yield()的目的是让相同优先级的线程之间能适当的轮转执行。但是，实际中无法保证yield()达到让步目的，因为让步的线程还有可能被线程调度程序再次选中。</p></li></ul><blockquote></blockquote><p>结论：<strong>yield()从未导致线程转到等待/睡眠/阻塞状态。在大多数情况下，yield()将导致线程从运行状态转到可运行状态，但有可能没有效果。</strong></p><p>#守护线程</p><blockquote><ul><li><p>public final void setDaemon(boolean on)<br> 将该线程标记为守护线程或用户线程。当正在运行的线程都是守护线程时，Java 虚拟机退出。<br> 该方法必须在启动线程前调用。</p></li><li><p>public final boolean isDaemon()<br> 测试该线程是否为守护线程。</p></li></ul></blockquote><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>/**</span></span>
<span class="line"><span> * Created by 侯彬彬 on 2016/4/14.</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>public  class MyCommon extends  Thread {</span></span>
<span class="line"><span>    @Override</span></span>
<span class="line"><span>    public void run() {</span></span>
<span class="line"><span>        for(int i = 0; i  **可见，普通线程结束时，守护线程也会结束。**</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#join方法</span></span>
<span class="line"><span></span></span>
<span class="line"><span>&gt; public final void join()</span></span>
<span class="line"><span>                throws InterruptedException等待该线程终止。</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>/**</p><ul><li><p>Created by 侯彬彬 on 2016/4/14.<br> */<br> public class JoinDemo {<br> public static void main(String[] args) throws InterruptedException {<br> Thread thread1 = new Thread() {<br> public void run() {<br> System.out.println(&quot;我是第一个&quot;);<br> try {<br> Thread.sleep(500);<br> } catch (InterruptedException e) {<br> e.printStackTrace();<br> }<br> System.out.println(&quot;我虽然睡了一会，但我是第二个&quot;);<br> };<br> };<br> thread1.start();</p><pre><code> Thread thread2 = new Thread() {
     public void run() {
         try {
             thread1.join();
         } catch (InterruptedException e) {
             e.printStackTrace();
         }// 等待t1线程 执行完结，才继续向下执行 在这阻塞子线程
         System.out.println(&quot;我是第三个&quot;);
     };
 };
 thread2.start();
</code></pre><p>}<br> }</p></li></ul><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>结果</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><p>我是第一个<br> 我虽然睡了一会，但我是第二个<br> 我是第三个</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span># 相关内容</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[线程-001-线程简介](http://blog.csdn.net/ryo1060732496/article/details/51151809)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[线程-002-基本的线程机制](http://blog.csdn.net/ryo1060732496/article/details/51154746)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[线程-003-线程的同步与锁](http://blog.csdn.net/ryo1060732496/article/details/51184874)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[线程-004-线程间的协作及状态迁移](http://blog.csdn.net/ryo1060732496/article/details/79377105)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,48)]))}const t=s(l,[["render",p]]),u=JSON.parse('{"path":"/posts/Thread/2019-01-19-thread-learn-02-basic.html","title":"轻松学习多线程 02-多线程的基本机制","lang":"zh-CN","frontmatter":{"title":"轻松学习多线程 02-多线程的基本机制","date":"2019-01-19T00:00:00.000Z","categories":["Thread"],"tags":["thread","java","sh"],"published":true,"description":"定义线程 实现线程的方式，上一章中已经提到。下面使用实现Runnable的方式 测试类 结果 run()只是相当于普通的方法，并没有开启线程。如果想开启线程，如下。 java.util.concurrent 接口 Executor /** Created by 侯彬彬 on 2016/4/14. */ public class ExecutorsDem...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-backend/posts/Thread/2019-01-19-thread-learn-02-basic.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"轻松学习多线程 02-多线程的基本机制"}],["meta",{"property":"og:description","content":"定义线程 实现线程的方式，上一章中已经提到。下面使用实现Runnable的方式 测试类 结果 run()只是相当于普通的方法，并没有开启线程。如果想开启线程，如下。 java.util.concurrent 接口 Executor /** Created by 侯彬彬 on 2016/4/14. */ public class ExecutorsDem..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:47:42.000Z"}],["meta",{"property":"article:tag","content":"thread"}],["meta",{"property":"article:tag","content":"java"}],["meta",{"property":"article:tag","content":"sh"}],["meta",{"property":"article:published_time","content":"2019-01-19T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:47:42.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"轻松学习多线程 02-多线程的基本机制\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2019-01-19T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:47:42.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834462000,"updatedTime":1755834462000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":7.16,"words":2147},"filePathRelative":"posts/Thread/2019-01-19-thread-learn-02-basic.md","localizedDate":"2019年1月19日","excerpt":"\\n<blockquote>\\n<p>实现线程的方式，上一章中已经提到。下面使用实现Runnable的方式</p>\\n</blockquote>\\n<div class=\\"language- line-numbers-mode\\" data-highlighter=\\"shiki\\" data-ext=\\"\\" style=\\"--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34\\"><pre class=\\"shiki shiki-themes one-light one-dark-pro vp-code\\"><code><span class=\\"line\\"><span>/**</span></span>\\n<span class=\\"line\\"><span> * Created by 侯彬彬 on 2016/4/14.</span></span>\\n<span class=\\"line\\"><span> */</span></span>\\n<span class=\\"line\\"><span>public class NumCounter implements Runnable {</span></span>\\n<span class=\\"line\\"><span>    private static int count = 0;</span></span>\\n<span class=\\"line\\"><span>    private final int id = count++;     //</span></span>\\n<span class=\\"line\\"><span></span></span>\\n<span class=\\"line\\"><span>    protected  int size = 5;      //默认计算数量</span></span>\\n<span class=\\"line\\"><span>    public NumCounter() {</span></span>\\n<span class=\\"line\\"><span>    }</span></span>\\n<span class=\\"line\\"><span>    public NumCounter(int size) {</span></span>\\n<span class=\\"line\\"><span>        this.size = size;</span></span>\\n<span class=\\"line\\"><span>    }</span></span>\\n<span class=\\"line\\"><span></span></span>\\n<span class=\\"line\\"><span>    /**</span></span>\\n<span class=\\"line\\"><span>     * 当前状态</span></span>\\n<span class=\\"line\\"><span>     */</span></span>\\n<span class=\\"line\\"><span>    protected void status() {</span></span>\\n<span class=\\"line\\"><span>        System.out.println(\\"#\\"+id+\\" count: \\" + size);</span></span>\\n<span class=\\"line\\"><span>    }</span></span>\\n<span class=\\"line\\"><span>    @Override</span></span>\\n<span class=\\"line\\"><span>    public void run() {</span></span>\\n<span class=\\"line\\"><span>        while(size-- &gt; 0) {</span></span>\\n<span class=\\"line\\"><span>            status();</span></span>\\n<span class=\\"line\\"><span>        }</span></span>\\n<span class=\\"line\\"><span>        System.out.println(\\"#\\"+id+\\" counter has done!\\");</span></span>\\n<span class=\\"line\\"><span>    }</span></span>\\n<span class=\\"line\\"><span>}</span></span></code></pre>\\n<div class=\\"line-numbers\\" aria-hidden=\\"true\\" style=\\"counter-reset:line-number 0\\"><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div><div class=\\"line-number\\"></div></div></div>","autoDesc":true}');export{t as comp,u as data};
