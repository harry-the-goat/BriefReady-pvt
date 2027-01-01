import { defineRailway, github, project, service } from "railway/iac";

export default defineRailway(() => {
  const deepFakeSentinel = service("deep-fake-sentinel", {
    source: github("harry-the-goat/BriefReady-pvt"),
    build: {
      buildEnvironment: "V3",
      builder: "DOCKERFILE",
      dockerfilePath: "/Dockerfile",
    },
    replicas: { "sfo": 1 },
  });

  return project("deep-fake-sentinel", {
    variables: { managed: false },
    resources: [deepFakeSentinel],
  });
});
