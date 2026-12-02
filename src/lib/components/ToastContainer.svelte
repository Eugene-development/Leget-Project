<script>
	import { onMount } from 'svelte';
	import { Toaster, toast as ding } from '@yusufceng1z/ding-svelte';
	import { notifyError } from '$lib/utils/notify-error.js';

	/** @type {HTMLDivElement} */
	let host;

	onMount(() => {
		const root = host.parentElement;
		if (!root) return;

		// A modal dialog makes the rest of the page inert, including fixed overlays.
		function placeToaster() {
			const modal =
				document.activeElement?.closest('dialog:modal') ??
				Array.from(document.querySelectorAll('dialog:modal')).at(-1);
			const target = modal ?? root;
			if (host.parentElement !== target) target?.append(host);
		}

		const unsubscribe = ding.subscribe(placeToaster);
		document.addEventListener('toggle', placeToaster, true);
		document.addEventListener('close', placeToaster, true);
		placeToaster();

		return () => {
			unsubscribe();
			document.removeEventListener('toggle', placeToaster, true);
			document.removeEventListener('close', placeToaster, true);
			if (host.parentElement !== root) root.append(host);
		};
	});
</script>

<svelte:window
	onerror={(event) => {
		if (!(event instanceof ErrorEvent) || event.target !== window) return;
		// Ding measures its own layout. A deferred ResizeObserver update is retried by the browser.
		if (
			event.message === 'ResizeObserver loop completed with undelivered notifications.' ||
			event.message === 'ResizeObserver loop limit exceeded'
		)
			return;
		notifyError(event.error);
	}}
	onunhandledrejection={(event) => notifyError(event.reason)}
/>

<div class="toast-host" bind:this={host}>
	<Toaster
		position="bottom-right"
		theme="light"
		labels={{ region: 'Уведомления', dismiss: 'Закрыть уведомление' }}
	/>
</div>
