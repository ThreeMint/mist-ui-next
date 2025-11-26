// 短横线-转换
function kebabCase(key) {
  const result = key.replace(/([A-Z])/g, ' $1').trim()
  return result.split(' ').join('-').toLowerCase()
}

function getSideEffects(
  partialName,
  options,
) {
  const { importStyle = 'css' } = options

  if (!importStyle)
    return

  if (importStyle === 'sass') {
    return [
      'mist-ui/modules/mist-ui//theme-chalk/base.scss',
      `mist-ui/modules/mist-ui//theme-chalk/${partialName}.scss`,
    ]
  }
  else {
    return [
      'mist-ui/lib/theme-chalk/base.css',
      `mist-ui/lib/theme-chalk/${partialName}.css`,
    ]
  }
}

export function ElementUiResolver(options = {}) {
  return {
    type: 'component',
    resolve: (name) => {
        //如果写了排除组件，会不处理
      if (options.exclude && name.match(options.exclude))
        return;

      if (/^MIST[A-Z]/.test(name)) {
        const compName = name.slice(5)
        const partialName = kebabCase(compName)
        if (partialName === 'collapse-transition') {
          return {
            from: `mist-ui/lib/transitions/${partialName}`,
          }
        }
        return {
          from: `mist-ui/lib/components/${partialName}`,
          sideEffects: getSideEffects(partialName, options),
        }
      }
    },
  }
}