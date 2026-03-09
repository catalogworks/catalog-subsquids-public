import { GraphQLClient } from "graphql-request";

export const apiClient = new GraphQLClient(
	"https://squidward.hasura.app/v1/graphql",
	{
		headers: {
			"x-hasura-admin-secret": process.env
				.SQUIDWARD_HASURA_GRAPHQL_ADMIN_SECRET as string,
		},
	},
);
