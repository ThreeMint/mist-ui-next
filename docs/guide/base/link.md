---
pageClass: link-page-class
---

# Link 文字链接
文字超链接

## 基础
基础的链接用法

::: demo **type**控制样式
```html
<template>
  <mist-link href="https://www.bilibili.com" target="_blank">默认链接</mist-link>
  <mist-link type="primary">主要链接</mist-link>
  <mist-link type="success">成功链接</mist-link>
  <mist-link type="warning">警告链接</mist-link>
  <mist-link type="danger">危险链接</mist-link>
</template>  
```
:::

## 禁用

::: demo **disabled**控制文字链接禁用状态。
```html
<template>
  <mist-link disabled>默认链接</mist-link>
  <mist-link type="primary" disabled>主要链接</mist-link>
  <mist-link type="danger" disabled>危险链接</mist-link>
</template>  
```
:::

## 下划线

::: demo **underline**控制文字链接下划线，默认为true。
```html
<template>
  <mist-link :underline="false">无下划线</mist-link>
  <mist-link>有下划线</mist-link>
</template>  
```
:::
