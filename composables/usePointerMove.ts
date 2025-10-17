export function usePointerMove() {
  const pointerPos = useState("pointer-position", () => ({
    x: 0,
    y: 0,
  }))

  onMounted(() => {
    window.addEventListener("pointermove", onPointerMove)
  })

  onBeforeUnmount(() => {
    window.removeEventListener("pointermove", onPointerMove)
  })

  function onPointerMove(event: PointerEvent) {
    pointerPos.value.x = event.clientX
    pointerPos.value.y = event.clientY
  }

  return pointerPos
}
