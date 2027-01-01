// What somebody typed in a form, kept in memory only, so it is still there when
// they come back from the login page. A reload forgets it
type Draft<Values> = {
  memberId: string | null; // null: written by a guest
  formKey: string; // which form it belongs to, e.g. the review's id
  values: Values;
};

// One draft per kind of form. A guest's draft also belongs to the customer who
// logs in next. A customer's draft stays after the end of the login, but is
// never given to another customer
export function createFormDraft<Values>() {
  let draft: Draft<Values> | null = null;

  function isOfAnother(memberId: string | null): boolean {
    if (!draft || draft.memberId === null || memberId === null) return false;
    return draft.memberId !== memberId;
  }

  return {
    // Changed after the login ended: it still belongs to that customer
    save(newDraft: Draft<Values>) {
      const memberId = newDraft.memberId ?? draft?.memberId ?? null;
      draft = { ...newDraft, memberId };
    },
    find(memberId: string | null, formKey: string): Values | null {
      if (!draft || isOfAnother(memberId)) return null;
      return draft.formKey === formKey ? draft.values : null;
    },
    clear() {
      draft = null;
    },
    // Called when a customer is logged in
    dropOfOthers(memberId: string) {
      if (isOfAnother(memberId)) draft = null;
    },
  };
}
