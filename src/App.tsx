import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store/rootReducer';
import Store from '../src/pages/store';
import Access from '../src/pages/access';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <Switch>
          <Route path="/store" component={Store} />
          <Route path="/access" component={Access} />
          <Route path="/" component={Access} />
          <Route path="/admin/create" component={Access} />
        </Switch>
      </Router>
    </Provider>
  );
};

export default App;