import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// 9:16 vertical, tuned for mobile feeds.
Config.setConcurrency(4);
