import { defineConfig } from "vite-plus";
import { ssg } from "@blog/ssg";

export default defineConfig({
  build: {
    cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"],
  },
  plugins: [
    ssg({
      siteUrl: "https://blog.h3y6e.com",
      title: "#a5ebec",
      description: "へいほぅの殴り書き",
      author: "heyhoe",
      authorUrl: "https://h3y6e.com",
      postsDir: "posts",
      embedsFile: "embeds.json",
      tagPath: "tags",
      typePath: "types",
      postTypes: [
        { name: "Build", description: "組み立てた記録" },
        { name: "Guide", description: "読者が再現するための手順" },
        { name: "Report", description: "作った・運用した・読んだものの報告" },
        { name: "Essay", description: "主張と考察" },
      ],
      originTrials: [
        {
          feature: "WebMCP",
          token:
            "AjqkX1D16Lz/WBs2WSWOI0q78l22BW/+kyx8K/IeUdEorzWW0xK8VoYIDi3AKzMiErehqIhd7+NDbGv51WwIZgkAAABOeyJvcmlnaW4iOiJodHRwczovL2Jsb2cuaDN5NmUuY29tOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDYzNjQ4MDB9",
          expires: "2027-03-30",
        },
        {
          feature: "SpeculationMeasurement",
          token:
            "At1elMZJi6cX8DMWciH6V/ujajhNC9nczZZg7tn4oiBHt8QzsibKhUqvuPJZBYRhWfLfXgn+nZETsowY0UozfgQAAABeeyJvcmlnaW4iOiJodHRwczovL2Jsb2cuaDN5NmUuY29tOjQ0MyIsImZlYXR1cmUiOiJTcGVjdWxhdGlvbk1lYXN1cmVtZW50IiwiZXhwaXJ5IjoxNzk5MTA3MjAwfQ==",
          expires: "2027-01-05",
        },
      ],
    }),
  ],
});
