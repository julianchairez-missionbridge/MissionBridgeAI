<script lang="ts">
	import TopNavBar from '$lib/components/UI/TopNavBar.svelte';
	const navItems = [
		{ title: 'Talent', href: '/Talent' },
		{ title: 'Roles', href: '/Roles' },
		{ title: 'Programs', href: '/Programs' },
		{ title: 'Intelligence', href: '/Intelligence' }
	];
</script>

<TopNavBar headerNavItems={navItems}></TopNavBar>
