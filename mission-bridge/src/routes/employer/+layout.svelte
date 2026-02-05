<script lang="ts">
	import TopNavBar from '$lib/components/UI/TopNavBar.svelte';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
	const navItems = [
		{ href: '/TalentPipeline', title: 'Talent' },
		{ href: '/EmployerJobPostings', title: 'Roles' },
		{ href: '/EmployerPrograms', title: 'Programs' },
		{ href: '/MilitaryIntelligence', title: 'Intelligence' }
	];
</script>

<TopNavBar headerNavItems={navItems}></TopNavBar>
{@render children()}
