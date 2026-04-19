import { DestroyRef, inject } from "@angular/core"

export const Destroy = (fn: () => void) => {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => fn)
}