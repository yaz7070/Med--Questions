---
title: "Nexus"
description: "Practice questions, flowcharts and notes for Schulich MD 2030, by course."
---

<section class="hero slim tight" style="--bc:var(--pri)"><div>
<p class="crumb">Schulich MD 2030</p>
<h1 class="hero-title">Nexus</h1>
<p class="hero-lede">Brand new practice material, in one place. Built with Claude for the Class of 2030. Pick a course.</p>
</div></section>

<ul class="cards courses">
<li><a class="card ccard" data-course="fom" href="/fom/"><span class="card-kicker">Fall 2026 &middot; Weeks 1 to 15</span><span class="card-title">Foundations of Medicine</span><span class="card-desc">1,188 questions, 7 practice tests, a final exam and 8 flowcharts.</span><span class="card-foot"><span class="set-go">Open</span></span></a></li>
<li><a class="card ccard" data-course="pom" href="/pom/"><span class="card-kicker">Winter 2027 &middot; Coming soon</span><span class="card-title">Principles of Medicine</span><span class="card-desc">Nothing here yet. Questions, practice tests and flowcharts show up as they are added.</span><span class="card-foot"><span class="set-go">Look inside</span></span></a></li>
</ul>

<script>(function(){if(location.hash==="#courses")return;var c=null;try{c=localStorage.getItem("nexus-course");if(!c)for(var i=0;i<localStorage.length;i++){if(/^differential-/.test(localStorage.key(i)||"")){c="fom";break;}}}catch(e){}var a=c&&document.querySelector('.courses [data-course="'+c+'"]');if(a)location.replace(a.href);})();</script>
