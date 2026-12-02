/**
 * 공책 줄무늬 배경 장식 (정적). 색이 있는 띠(Hero·Event)에 깔아 "읽기·공부" 분위기를 낸다.
 * 40px 간격의 가는 가로줄을 아주 옅게 긋고, 위에서 아래로 흐려지게 한다. 부모에 relative·overflow 처리가 필요하다.
 */
export function RuledLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_39px,var(--color-accent)_39px,var(--color-accent)_40px)] opacity-[0.07] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
    />
  );
}
