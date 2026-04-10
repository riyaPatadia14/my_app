
export const Navigation = () => {
    return (
        <nav className="navbar bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand">Navbar</a>

                <form className="d-flex align-items-center gap-2" role="search">

                    <div className="input-group rounded-0">
                        <input
                            type="search"
                            className="form-control border-end-0 shadow-none rounded-0 border border-dark-subtle"
                            placeholder="Search"
                            aria-label="Search"
                        />
                        <span className="input-group-text bg-white border-start-0  rounded-0 border-dark-subtle">
                            <i className="fa fa-search text-dark"></i>
                        </span>
                    </div>
                      <button
                        className="btn border border-dark-subtle bg-white rounded-0"
                        type="button"
                    >
                       <i className="fa fa-bell-o" aria-hidden="true"></i>
                    </button>
  <button
                        className="btn border border-dark-subtle bg-white rounded-0"
                        type="button"
                    >
                       <i className="fa fa-calendar" aria-hidden="true"></i>
                    </button>
                    <button
                        className="btn border border-dark-subtle bg-white rounded-0"
                        type="button"
                    >
                        <i className="fa fa-user text-dark"></i>
                    </button>

                </form>
            </div>
        </nav>
    );
}