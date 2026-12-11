
function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <h2>Blog CMS</h2>
      </div>

      <nav>
        <a href="/admin">Dashboard</a>
        <a href="/admin/posts">All Posts</a>
        <a href="/admin/create-post">Add New Post</a>
        <a href="/admin/categories">Categories</a>
        <a href="/admin/media">Media Library</a>
        <a href="/admin/settings">Settings</a>
      </nav>
    </aside>
  );
}

export default Sidebar;
