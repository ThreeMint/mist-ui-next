# Rate 评分
评分组件

## 基础用法
::: demo `v-model`绑定值，`max`是评分的数值，同时也控制图标的数量，且必须为整数
```html
<template>
  <mist-rate v-model="rateValue" :max="5"></mist-rate>
</template>
<script>
  export default {
    data() {
      return {
        rateValue: 3
      }
    }
  };
</script>
```
:::

## 禁用
::: demo `disabled`组件为只读，`show-score`开启，在末尾显示评分数值。`score-template`为显示的模板，会替换`{value}`。`score-color`可改变文字颜色。
```html
<template>
  <mist-rate
    v-model="rateValue2"
    disabled
    show-score
    score-template="值为：{value}"
    score-color="#0fb5d0"
  ></mist-rate>
</template>
<script>
  export default {
    data() {
      return {
        rateValue2: 3
      }
    }
  };
</script>
```
:::


## Event

| 事件名称 | 说明                            | 回调参数   |
| -------- | ------------------------------- | ---------- |
| change   | 状态发生变化时的回调函数 | 新状态的值 |