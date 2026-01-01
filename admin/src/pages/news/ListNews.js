import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getNews, removeNews, updateNews } from "slice/newsSlice";
import AdminTable from "common/AdminTable";
import TruncatedMessage from "common/TruncatedMessage";
import { toast } from "react-toastify";

const ListNews = () => {
  const dispatch = useDispatch();
  const { data: newsList } = useSelector((state) => state.news);

  const [selectedNews, setSelectedNews] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    publishedDate: "",
    image: null,
    existingImage: "",
  });

  useEffect(() => {
    dispatch(getNews());
  }, [dispatch]);

  const handleEditClick = (news) => {
    setSelectedNews(news);
    setFormData({
      title: news.title,
      content: news.content,
      publishedDate: news.publishedDate,
      image: null,
      existingImage: news.image
        ? `${process.env.REACT_APP_BACKEND}uploads/news/${news.image}`
        : "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedNews(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { files } = e.target;
    setFormData((prev) => ({ ...prev, image: files[0] }));
  };

  const handleSaveChanges = async () => {
    const updatedData = new FormData();
    updatedData.append("title", formData.title);
    updatedData.append("content", formData.content);
    updatedData.append("publishedDate", formData.publishedDate);
    if (formData.image) {
      updatedData.append("imageUpdate", formData.image);
    }

    setLoading(true);
    try {
      await dispatch(updateNews({ id: selectedNews.id, data: updatedData })).unwrap();
      toast.success("✅ News updated successfully!");
      dispatch(getNews());
      closeModal();
    } catch (error) {
      toast.error("❌ Failed to update news");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (id) => {
    if (window.confirm("Are you sure you want to delete this news?")) {
      dispatch(removeNews(id));
      toast.success("🗑️ News removed!");
    }
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ row }) =>
        row.original.image ? (
          <img
            src={`${process.env.REACT_APP_BACKEND}uploads/news/${row.original.image}`}
            
            alt={row.original.title}
            width={50}
          />
        ) : (
          "No Image"
        ),
    },
    { Header: "Title", accessor: "title" },
    {
      Header: "Content",
      accessor: "content",
      Cell: ({ row }) => <TruncatedMessage text={row.original.content} maxLength={40} />,
    },
    { Header: "Published Date", accessor: "publishedDate" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button className="btn removebtn mx-1" onClick={() => handleRemove(row.original.id)}>
            Remove
          </button>
          <button className="btn editbtn mx-1" onClick={() => handleEditClick(row.original)}>
            Edit
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="container-fluid mt-5">
        <div className="mainheadig mx-4">
          <h4 className="text-white font-weight-bold">News List</h4>
        </div>

        {newsList?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={newsList} />
        ) : (
          <p className="text-white mx-4">No news found.</p>
        )}
      </div>

      {showModal && selectedNews && (
        <>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit News</h5>
                  <button type="button" className="close" onClick={closeModal}>
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder="Title"
                  />
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    rows="4"
                    placeholder="Content"
                  />
                  <input
                    type="date"
                    name="publishedDate"
                    value={formData.publishedDate}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                  />
                  <input
                    type="file"
                    name="imageUpdate"
                    onChange={handleFileChange}
                    className="form-control mb-2"
                    accept="image/*"
                  />
                  {formData.image ? (
                    <img
                      src={URL.createObjectURL(formData.image)}
                      alt="Preview"
                      width={100}
                      className="mt-2"
                    />
                  ) : formData.existingImage ? (
                    <img
                      src={formData.existingImage}
                      alt="Existing"
                      width={100}
                      className="mt-2"
                    />
                  ) : (
                    <p>No Image</p>
                  )}
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={closeModal}>
                    Close
                  </button>
                  <button className="btn btn-primary" onClick={handleSaveChanges} disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};

export default ListNews;
