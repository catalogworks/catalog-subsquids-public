/** @type {import('next').NextConfig} */
const nextConfig = {
	env: {
		SQUIDWARD_HASURA_GRAPHQL_ADMIN_SECRET:
			process.env.SQUIDWARD_HASURA_GRAPHQL_ADMIN_SECRET,
	},
};

module.exports = nextConfig;
