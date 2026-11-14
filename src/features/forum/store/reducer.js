const toggle = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function reducer(state, action) {
  switch (action.type) {
    case 'ADD_POST':
      return { ...state, posts: [action.post, ...state.posts] };
    case 'ADD_COMMENT':
      return { ...state, comments: [...state.comments, action.comment] };
    case 'VOTE': { // clicking the same arrow again clears the vote
      const next = state.votes[action.id] === action.value ? 0 : action.value;
      const votes = { ...state.votes };
      if (next === 0) delete votes[action.id]; else votes[action.id] = next;
      return { ...state, votes };
    }
    case 'TOGGLE_BOOKMARK':
      return { ...state, bookmarks: toggle(state.bookmarks, action.id) };
    case 'TOGGLE_JOIN':
      return { ...state, joined: toggle(state.joined, action.slug) };
    default:
      return state;
  }
}
