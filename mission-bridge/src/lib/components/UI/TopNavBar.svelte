<script lang="ts" module>
	export type HeaderNavItem = {
		href: string;
		title: string;
	};
</script>

<script lang="ts">
	import logo from '$lib/assets/logo.svg';

	let { headerNavItems }: { headerNavItems: HeaderNavItem[] } = $props();
</script>

<header
	class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
>
	<div class="flex h-16 max-w-480 items-center justify-between px-4 not-even:mx-auto lg:px-8">
		<!-- Left -->
		<div class="flex items-center gap-8">
			<!-- Mobile menu -->
			<button class="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Open menu">
				<img src={logo} alt="Logo" class="h-5 w-5" />
			</button>

			<!-- Logo -->
			<a href="/EmployerDashboard" class="hidden lg:block">
				<img
					src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69802f40a2b95c207f635362/7cc25dae9_FullLogo_Transparent_NoBuffer-2.png"
					alt="MissionBridge.ai"
					class="h-8 transition-opacity hover:opacity-80"
				/>
			</a>

			<!-- Desktop Nav -->
			<nav class="hidden items-center gap-1 lg:flex">
				{#each headerNavItems as item}
					<a
						href={item.href}
						class="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900"
					>
						{item.title}
					</a>
				{/each}
			</nav>
		</div>

		<!-- Right -->
		<div class="flex items-center gap-3">
			<!-- Notifications -->
			<button
				class="relative rounded-lg p-2 transition-colors hover:bg-slate-100"
				aria-label="Notifications"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="h-5 w-5 text-slate-600"
				>
					<path d="M10.268 21a2 2 0 0 0 3.464 0" />
					<path
						d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
					/>
				</svg>
			</button>

			<!-- User menu trigger -->
			<button
				type="button"
				class="flex items-center gap-2 rounded-lg p-1.5 transition-colors hover:bg-slate-100"
				aria-haspopup="menu"
				aria-expanded="false"
			>
				<div class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900">
					<span class="text-xs font-semibold text-white">J</span>
				</div>

				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="hidden h-4 w-4 text-slate-400 lg:block"
				>
					<path d="m6 9 6 6 6-6" />
				</svg>
			</button>
		</div>
	</div>
</header>
