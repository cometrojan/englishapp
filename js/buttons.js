/* ================= 버튼 ================= */
$("#startBtn").onclick=()=>startGame("quick");
$("#opBtn").onclick=()=>{$("#ops").hidden=!$("#ops").hidden;if(!$("#ops").hidden)$("#ops").scrollIntoView({behavior:"smooth"})};
$("#opList").addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(b)startGame("op",OPS.find(s=>s.id===b.dataset.o))});
$("#talkBtn").onclick=()=>{$("#scenes").hidden=!$("#scenes").hidden;if(!$("#scenes").hidden)$("#scenes").scrollIntoView({behavior:"smooth"})};
$("#sceneList").addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(b)startGame("talk",SCENES.find(s=>s.id===b.dataset.s))});
$("#hbRow").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;const c=CHARS.find(x=>x.id===b.dataset.c);if(!c||!charOpen(c))return;S.char=c.id;S.chAt=Date.now();save();mountRobots();renderHome();ding(1)});
$("#hChars").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;const c=CHARS.find(x=>x.id===b.dataset.c);if(!c||!charOpen(c))return;S.char=c.id;S.chAt=Date.now();save();mountRobots();renderHome();ding(1)});
$("#againBtn").onclick=()=>startGame(lastGame.mode,lastGame.scene);
$("#homeBtn").onclick=()=>{if(lastGame.scene&&lastGame.scene.usec){openBook(lastGame.scene.unit);return}renderHome();show("home");setupIntro()};
$("#micl").onclick=()=>{if(G&&!G.busy&&G.phase!=="done")$("#mic").onclick()};
$("#mic").onclick=()=>{
  if(!G)return;
  if(G.busy){listenCancelled=true;if(stopCurrent)stopCurrent();return}
  if(G.phase==="done")return;
  stopSay();G.miss=0;runListen(++G.token);
};
$("#listenBtn").onclick=async()=>{if(!G||G.phase==="done")return;listenCancelled=true;if(stopCurrent)stopCurrent();const tok=++G.token;G.busy=false;micIdle(" ");await sleep(200);await sayItem();if(alive(tok))autoListen(tok,300)};
$("#koBtn").onclick=()=>{$("#ko").hidden=!$("#ko").hidden};
$("#helpBtn").onclick=()=>{if(!G||G.phase!=="answer")return;listenCancelled=true;if(stopCurrent)stopCurrent();record(G.item,"practice","");log("모르겠어요",{id:G.item.id});goRepeat("괜찮아! 영어로는 \"I don't know.\"라고 말하면 돼. 이제 같이 해 보자 👇")};
$("#nextBtn").onclick=()=>{if(G){listenCancelled=true;if(stopCurrent)stopCurrent();nextItem()}};
$("#quitBtn").onclick=()=>{if(!G)return;tick();finish(false)};
$("#rKnown").parentElement.addEventListener("click",e=>{const b=e.target.closest(".say");if(b)say(b.dataset.t,0.8);const s=e.target.closest(".star");if(s){starSentence(s.dataset.en,s.dataset.ko);s.textContent="⭐ 저장!"}});
$("#doneBtn").onclick=doneTalking;
