<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  background: #0b1321;
  color: #f3f6fc;
  font-family: Roboto, sans-serif;
}
:focus-visible {
  outline: 2px solid #b5caff;
  outline-offset: 3px;
}
.page-shell {
  min-height: 100vh;
  background: #0b1321;
  color: #f3f6fc;
  display: flex;
  flex-direction: column;
}
.site-header {
  min-height: 72px;
  padding: 0 max(24px, calc((100% - 1200px) / 2));
  border-bottom: 1px solid #283449;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.brand {
  color: #f3f6fc;
  text-decoration: none;
  font-weight: 800;
  letter-spacing: 0.08em;
  white-space: nowrap;
}
.brand-mark {
  width: 22px;
  height: 22px;
  vertical-align: middle;
  margin-right: 8px;
}
.brand-light {
  color: #91a0b6;
  font-weight: 400;
}
.header-note,
.eyebrow {
  color: #92aeea;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
}
.header-note {
  color: #8796ac;
}
.container {
  width: min(1200px, calc(100% - 48px));
  margin: 0 auto;
  flex: 1;
  padding-bottom: 80px;
}
.button {
  border-radius: 8px;
  padding: 12px 18px;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
}
.primary {
  background: #b5caff;
  color: #101a2b;
  border: 1px solid #b5caff;
}
.primary:hover {
  background: #d0ddff;
}
.secondary {
  background: transparent;
  color: #e4ebf7;
  border: 1px solid #53617a;
}
.secondary:hover {
  background: #26334a;
}
.state {
  background: #162033;
  border: 1px solid #35425a;
  border-radius: 12px;
  padding: 28px;
  margin-bottom: 20px;
  color: #c3cede;
  text-align: center;
}
.state .button {
  margin-top: 16px;
}
.muted {
  color: #aab7ca;
}
.footer {
  border-top: 1px solid #283449;
  padding: 26px max(24px, calc((100% - 1200px) / 2));
  color: #a8b6cb;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.footer span {
  font-weight: 400;
  letter-spacing: 0;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 600px) {
  .header-note {
    display: none;
  }
  .footer {
    flex-direction: column;
  }
}
</style>
