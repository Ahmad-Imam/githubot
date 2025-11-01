import { auth } from "@clerk/nextjs/server";
import React from "react";
import { aiGenerateEmbeddings, aiSummariseCommit } from "~/lib/gemini";
import { pollCommits } from "~/lib/github";
import { loadGithubRepo } from "~/lib/github-loader";

export default async function QAPage() {
  // const commits = await pollCommits("cmhc7ekoj0006qt0l1prrgf5k");
  // console.log("commits", commits);

  const diff = `

  diff --git a/docker-compose.yml b/docker-compose.yml
index b879a4982..bc5da27c1 100644
--- a/docker-compose.yml
+++ b/docker-compose.yml
@@ -1,11 +1,22 @@
 services:
 
-  llm:
+  llm: &llm
     image: ollama/ollama:latest
     profiles: ["linux"]
     networks:
       - net
 
+  llm-gpu:
+    <<: *llm
+    profiles: ["linux-gpu"]
+    deploy:
+      resources:
+        reservations:
+          devices:
+            - driver: nvidia
+              count: all
+              capabilities: [gpu]
+
   pull-model:
     image: genai-stack/pull-model:latest
     build:
 `;

  console.log("summarising diff...");
  // const res = await aiSummariseCommit(diff);
  // console.log(res);

  // const res = await loadGithubRepo(
  //   "https://github.com/Ahmad-Imam/Pytorch-practice",
  // );

  // console.log(res);

  // const res = await aiGenerateEmbeddings("hello world");
  // console.log(res);
  return <div>QA page</div>;
}
