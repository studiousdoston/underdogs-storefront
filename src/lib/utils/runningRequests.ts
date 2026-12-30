// Ids of the requests a slice waits for. Clearing the slice's state forgets
// them, so an answer that comes after a logout can be recognised and ignored
export type RunningRequests = Record<string, true>;

type WithRunningRequests = { runningRequests: RunningRequests };
type ThunkAction = { meta: { requestId: string } };

export function addRunningRequest(
  state: WithRunningRequests,
  action: ThunkAction,
) {
  state.runningRequests[action.meta.requestId] = true;
}

export function removeRunningRequest(
  state: WithRunningRequests,
  action: ThunkAction,
) {
  delete state.runningRequests[action.meta.requestId];
}

export function isRunningRequest(
  state: WithRunningRequests,
  action: ThunkAction,
): boolean {
  return Boolean(state.runningRequests[action.meta.requestId]);
}
