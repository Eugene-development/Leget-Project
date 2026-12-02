import { browser } from '$app/environment';
import { toast } from '@yusufceng1z/ding-svelte';

export class ToastState {
	add(message, type = 'success', duration = 4000) {
		if (!browser) return;

		if (
			type === 'error' &&
			toast
				.getState()
				.toasts.some(
					(item) =>
						item.type === 'error' &&
						item.title === message &&
						(item.phase === 'enter' || item.phase === 'open')
				)
		)
			return;

		toast.show(type, message, {
			duration,
			secondary: { label: 'Закрыть', onClick() {} }
		});
	}

	success(message, duration) {
		this.add(message, 'success', duration);
	}

	error(message, duration) {
		this.add(message, 'error', duration);
	}

	remove(id) {
		if (browser) toast.dismiss(id);
	}
}

export const toastState = new ToastState();
