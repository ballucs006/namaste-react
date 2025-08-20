const parent =React.createElement(
    'div', {id: 'level1parent', className: 'main-parent'},
    [React.createElement(
    'div', {id: 'child 1', className: 'parent1'},
    [React.createElement(
            'h1',
            {id: 'divId1', className: 'heading1', xyz: 'attributr1'}, 
            'Hello World from React! H1 tag'
        ), React.createElement(
            'h2',
            {id: 'divId2', className: 'heading2', xyz: 'attributr2'}, 
            'Hello World from React! h2 tag'
        )]
), React.createElement(
    'div', {id: 'child 2', className: 'parent2'},
    [React.createElement(
            'h1',
            {id: 'divId3', className: 'heading1', xyz: 'attributr1'}, 
            'Hello World from React! H1 tag'
        ), React.createElement(
            'h2',
            {id: 'divId4', className: 'heading2', xyz: 'attributr2'}, 
            'Hello World from React! h2 tag'
        )]
)]
);        

        console.log(parent); // this is a react element
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(parent); // reder is used to render the react element() on the root div this will convert the object to html element
    