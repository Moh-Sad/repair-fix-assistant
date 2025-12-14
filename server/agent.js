import { StateGraph, Annotation } from "@langchain/langgraph";
import { searchDevice, listGuides, getGuide } from "./tools/ifixit.js";
import { webSearch } from "./tools/webSearch.js";

/**
 * State definition
 */
const GraphState = Annotation.Root({
  messages: Annotation({
    default: () => [],
  }),
  result: Annotation({
    default: () => null,
  }),
});

const graph = new StateGraph(GraphState);

/**
 * Primary: iFixit
 */
graph.addNode("ifixit_search", async (state) => {
  const userQuery = state.messages[state.messages.length - 1];

  const devices = await searchDevice(userQuery);
  if (!devices.length) return {};

  const deviceTitle = devices[0].title;
  const guides = await listGuides(deviceTitle);
  if (!guides.length) return {};

  const guide = await getGuide(guides[0].guideid);
  return { result: guide };
});

/**
 * Fallback
 */
graph.addNode("fallback", async (state) => {
  const userQuery = state.messages[state.messages.length - 1];
  const result = await webSearch(userQuery);
  return { result };
});

/**
 * Final node (IMPORTANT)
 */
graph.addNode("final", async (state) => state);

/**
 * Conditional routing
 */
graph.addConditionalEdges("ifixit_search", (state) =>
  state.result ? "final" : "fallback"
);

/**
 * Entry & finish
 */
graph.setEntryPoint("ifixit_search");
graph.setFinishPoint("final");

export const agent = graph.compile();
