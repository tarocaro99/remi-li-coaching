// Assistant: round chat button bottom right, a panel of suggested actions that drafts
// in Remi's voice (nothing sends until she approves), and the confirmation toast.
// <ai-assistant :ai="ai" :I="I"></ai-assistant>   (ai comes from DCLogic.aiVals in js/app.js)

export const AiAssistant = {
  props: { ai: Object, I: Object },
  data: () => ({ own: '' }),
  computed: {
    // the draft box grows with its text (about 44 characters a line in the panel)
    rows() { return Math.max(3, (this.ai.draft || '').split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 44)), 0)); },
  },
  methods: {
    // Edit puts the cursor at the end of the draft, ready to type
    edit() { const t = this.$refs.draft; if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } },
    // what Remi types at the bottom becomes her own draft, which she can still edit before sending
    writeOwn() { this.ai.writeOwn(this.own.trim()); this.own = ''; this.$nextTick(() => this.edit()); },
  },
  template: `
<template v-if="ai.open">
<div class="glass pop" :class="{ 'has-draft': ai.hasDraft }" data-layer="assistant panel" style="position:absolute;right:28px;bottom:92px;width:380px;border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:12px;z-index:30;background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(250,252,248,.9))">
<div style="display:flex;justify-content:space-between;align-items:center">
<span style="display:flex;align-items:center;gap:8px"><span style="width:32px;height:32px;border-radius:50%;background:#2F3D2E;display:flex;align-items:center;justify-content:center;flex:none"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256"><path :d="I.chatCircleDots.f" fill="#FFFFFF" /></svg></span><span style="display:flex;flex-direction:column"><span class="sub" style="font-weight:600;font-size:15px">Assistant</span><span style="font-size:13px;color:#5E6B58">Writes in Remi’s voice. Nothing sends until you approve it.</span></span></span>
<button @click="ai.toggle" aria-label="Close assistant" class="btn" style="padding:6px;background:transparent"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256"><path :d="I.x.f" fill="#2F3D2E" /></svg></button>
</div>
<div style="display:flex;flex-direction:column;gap:6px">
<template v-for="(s, s_i) in ai.items" :key="s_i">
<button @click="s.pick" class="btn ai-option" :class="{ on: s.on }" :style="{ background: s.bg }">{{s.label}}</button>
</template>
</div>
<template v-if="ai.hasDraft">
<div class="card in" style="padding:12px 14px;display:flex;flex-direction:column;gap:8px;background:#FBFCFA">
<span style="display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:600;color:#4F6B35">{{ai.kind}}<span v-if="ai.edited" style="font-weight:500;color:#5E6B58">Edited</span></span>
<textarea ref="draft" class="type ai-draft" :aria-label="ai.kind + ', you can edit it'" :value="ai.draft" @input="ai.onDraft" :rows="rows" placeholder="Type your message" style="margin:0;font-size:13px;line-height:1.5;border:1px solid transparent;border-radius:10px;padding:6px 8px;margin:-6px -8px;background:transparent;resize:none;outline:0;width:auto"></textarea>
<div class="ai-draft-actions" style="display:flex;gap:8px;justify-content:flex-end">
<button @click="edit" class="btn btn-soft" style="padding:7px 14px;font-size:13px">Edit</button>
<button @click="ai.send" :disabled="ai.empty" class="btn btn-matcha lg" :style="{ padding:'7px 14px', fontSize:'13px', opacity: ai.empty ? .5 : 1 }">{{ai.sendLabel}}</button>
</div>
</div>
</template>
<div style="display:flex;align-items:center;gap:8px;border:1px solid #E1E8DA;border-radius:14px;padding:8px 10px;background:#FFFFFF">
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256"><frost-icon :ic="I.microphone" tint="#A9D8D0" front="#5E6B58" /></svg>
<input aria-label="Write your own message" :placeholder="ai.placeholder" v-model="own" @keydown.enter.prevent="writeOwn" style="flex:1;border:0;outline:0;font-size:13px;background:transparent"><button v-if="own.trim()" @click="writeOwn" class="btn" aria-label="Use this as a draft" style="padding:4px;background:transparent"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256"><path :d="I.paperPlaneTilt.f" fill="#4F6B35" /></svg></button>
</div>
</div>
</template>
<button @click="ai.toggle" class="btn btn-ink lg fab" data-layer="assistant chat" :aria-label="ai.btnLabel" :title="ai.btnLabel"><template v-if="ai.open"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 256 256"><path :d="I.x.f" fill="#FFFFFF" /></svg></template><template v-if="ai.closed"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 256 256"><path :d="I.chatCircleDots.f" fill="#FFFFFF" /></svg></template></button>
<template v-if="ai.toast">
<div class="pop glass" style="position:absolute;left:50%;bottom:28px;transform:translateX(-50%);z-index:40;border-radius:999px;padding:10px 18px;font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256"><frost-icon :ic="I.checkCircle" tint="#BBD3A0" front="#4F6B35" /></svg>{{ai.toastText}}</div>
</template>`,
};
