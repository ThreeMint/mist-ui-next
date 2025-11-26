# Badge 标记
在按钮等组件上显示数字或文本状态标记。

## 基础用法
常见的消息数量显示。
::: demo 通过 `value` 属性，接收 `Number` 或 `String`。
```html
<mist-badge :value="3" class="item">
  <mist-button>消息</mist-button>
</mist-badge>
<mist-badge :value="50"  type="primary" class="item">
  <mist-button>提示</mist-button>
</mist-badge>
<mist-badge :value="20"  type="warning" class="item">
  <mist-button>提示</mist-button>
</mist-badge>
<style>
.item{
  margin-right: 40px;
}
</style>

```
:::

## 标记设置文本内容
除了数字，可以显示文本。
::: demo 向 `value` 属性，传递 `String`类型，即使文本。
```html
<mist-badge value="新消息" class="item">
  <mist-button>回复</mist-button>
</mist-badge>
<mist-badge value="new" class="item">
  <mist-button>评论</mist-button>
</mist-badge>
<style>
.item{
  margin-right: 40px;
}
</style>

```
:::

## 最大值
自定义最大值。
::: demo 向 `max` 属性，**必须**传递 `Number` 类型，才能生效。
```html
<mist-badge :value="101" :max="99" class="item">
  <mist-button>消息</mist-button>
</mist-badge>

```
:::

## 显示为点形式
常用的红点形式，表示有新的内容。
::: demo 设置 `is-dot` 属性，开启，接收一个`Boolean`。
```html
<mist-badge is-dot>
  <mist-button type="primary">消息</mist-button>
</mist-badge>

```
:::