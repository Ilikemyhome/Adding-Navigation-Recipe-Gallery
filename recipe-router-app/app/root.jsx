import { Links, Meta, Outlet, Link } from "react-router";


export default function Root() {
  return (
    <html>
      <head>
        <Meta />
        <Links />
      </head>

      <body style={{ background: "#f7f5f2", margin: 0 }}>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/gallery">Gallery</Link>
        </nav>

        <Outlet />   
      </body>
    </html>
  );
}
