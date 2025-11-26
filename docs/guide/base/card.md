# Card 卡片
在卡片中展示内容。

## 基础用法
包含基本标题，内容和操作。
::: demo 通过 **template**标签，指定**header**插槽以此展示卡片标题，它是可选的。
```html
<template>
  <mist-card class="demo-card">
    <template v-slot:header>
      <span>卡片标题</span>
      <mist-button type="primary" size="mini" class="demo-btn">按钮</mist-button>
    </template>
    <div v-for="num in 4" :key="num" style="font-size: 14px; margin-bottom: 18px">
      {{ "内容展示 " + num }}
    </div>
  </mist-card>
</template>
<style>
  /* .demo-card{
    width: 480px;
  } */
  .demo-btn{
    float: right;
  }
</style>
```
:::

## 简单卡片
只包含内容。
::: demo
```html
<template>
  <mist-card class="demo-card2">
    <div v-for="num in 4" :key="num" style="font-size: 14px; margin-bottom: 18px">
      {{ "内容展示 " + num }}
    </div>
  </mist-card>
</template>
<style>
  /* .demo-card2{
    width: 480px;
  } */
</style>
```
:::

## 自定义内容
可以包含丰富的内容展示。
::: demo 配置 **body-style** 属性来自定义 **body** 部分的 **style** ，**body-style** 接收一个**对象**。
```html
<template>
  <mist-card :body-style="{ 'font-size': '18px', 'background-color': '#eee' }">
    <span>自定义内容</span>
    <div style="font-size: 14px;">卡片自定义内容,卡片自定义内容,卡片自定义内容</div>
  </mist-card>
</template>
```
:::