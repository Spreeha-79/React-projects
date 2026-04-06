import './App.css';

function App() {
  return (
    <>
      <div className='flex justify-center items-center h-screen'>
        <h1 className='bg-green-500 text-black p-5 rounded mx-auto w-fit'>Tailwind test</h1>
        <div class="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
          <img class="size-12 shrink-0" src="https://images.unsplash.com/photo-1774244764160-c6db8d01c4a8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="ChitChat Logo" />
          <div>
            <div class="text-xl font-medium text-black dark:text-white">ChitChat</div>
            <p class="text-gray-500 dark:text-gray-400">You have a new message!</p>
          </div>
        </div>
      </div>

    </>
  );
}

export default App;
