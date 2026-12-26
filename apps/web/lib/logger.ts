type Fields = Record<string, unknown>;

/** One JSON line per entry, so the Vercel logs can be searched by field. */
export const logger = {
	info(message: string, fields?: Fields): void {
		console.log(JSON.stringify({ ...fields, level: "info", message }));
	},
};
