import { StateGraph } from "@langchain/langgraph";
import { searchDevice, listGuides, getGuide } from "./tools/ifixit.js";
import { webSearch } from "./tools/webSearch.js";

const graph = new StateGraph({
  messages: [],
  result: null,
});

graph.addNode("ifixit_search", async (state) => {
  const userQuery = state.messages.at(-1);
  const devices = await searchDevice(userQuery);

  if (!devices.length) {
    return { result: null };
  }

  const device = devices[0].title;
  const guides = await listGuides(device);

  if (!guides.length) {
    return { result: null };
  }

  return { result: await getGuide(guides[0].guideid) };
});

graph.addNode("fallback", async (state) => {
  return { result: await webSearch(state.messages.at(-1)) };
});

graph.addConditionalEdges("ifixit_search", (state) =>
  state.result ? "end" : "fallback"
);

graph.setEntryPoint("ifixit_search");
graph.setFinishPoint("end");

export const agent = graph.compile();